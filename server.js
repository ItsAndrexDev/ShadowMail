import express from "express";
import Database from "better-sqlite3";
import cookieParser from "cookie-parser";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcrypt";
import cors from "cors"
import parseMails from "./parseMails.mjs";
import updateUsercount from "./usercountPolling.mjs";
import { readFile,readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { count } from "console";
import { randomInt } from "crypto";
const db = new Database("shadowmail.db");


try {
  db.pragma("foreign_keys = ON");

  const schema = readFileSync('./schema.sql', 'utf8');
  db.exec(schema);

  const addressColumns = db.prepare("PRAGMA table_info(address)").all().map((column) => column.name);
  if (!addressColumns.includes("username")) db.exec("ALTER TABLE address ADD COLUMN username TEXT");
  if (!addressColumns.includes("alias")) db.exec("ALTER TABLE address ADD COLUMN alias TEXT NOT NULL DEFAULT ''");
  if (!addressColumns.includes("banner_color")) db.exec("ALTER TABLE address ADD COLUMN banner_color TEXT NOT NULL DEFAULT '#5478a8'");
  const usernameExists = db.prepare("SELECT 1 FROM address WHERE username = ?");
  const updateUsername = db.prepare("UPDATE address SET username = ? WHERE id = ?");
  for (const address of db.prepare("SELECT id FROM address WHERE username IS NULL OR username = ''").all()) {
    let username;
    do { username = Array.from({ length: 8 }, () => "abcdefghijklmnopqrstuvwxyz0123456789"[randomInt(36)]).join(""); }
    while (usernameExists.get(username));
    updateUsername.run(username, address.id);
  }
  db.exec("CREATE UNIQUE INDEX IF NOT EXISTS address_username_unique ON address(username)");

  console.log("Database initialized safely. Zero data lost.");
} catch (err) {
  console.error("Schema initialization failed:", err.message);
  process.exit(1); // Stop the server if the database fails to load properly
}


const app = express()
const PORT = 3030;
const SALT_ROUNDS = 10

app.use(cors({
    origin: "https://shadowmail.win", // or your dev URL
    credentials: true
}));

app.set('trust proxy', true);
app.use((req, res, next) => {
    // Cloudflare sometimes passes 'http' in cf-visitor, even though it’s actually HTTPS
    if (req.headers["cf-visitor"]?.includes('"http"')) {
        req.headers["x-forwarded-proto"] = "https";
    }
    next();
});

app.use(express.json());
app.use(cookieParser());
app.use(express.static("frontend/dist"));

app.get("/user-count", (req,res) => {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const filePath = path.join(__dirname, "usercount.txt")
    readFile(filePath,(err,data) => {
        if (err) {
            console.error(err);
            return res.json({
                schemaVersion:1,
                label:"Users",
                message: "loading",
                color: "green"
            })
        }
        res.json({
            schemaVersion:1,
            label:"Users",
            message: data.toString().trim(),
            color: "green"
        })
    })
    
})
// polling functions
parseMails();
updateUsercount();

function getSession(cookie) {
    const session = db.prepare("SELECT * FROM valid_sessions WHERE id = ?", { readonly: true }).get(cookie);
    if (!session) return null;
    return session;
}

function getUser(id) {
    const user = db.prepare("SELECT * from users WHERE id = ?", { readonly: true }).get(id);
    if (!user) return null;
    return user
}

function getAddresses(userId) {
    const addresses = db.prepare("SELECT * FROM address WHERE user_id = ?", { readonly: true }).all(userId);
    return addresses
}

function makeAddressUsername() {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    return Array.from({ length: 8 }, () => chars[randomInt(chars.length)]).join("");
}

function getOwnedAddress(session, username) {
    return db.prepare("SELECT * FROM address WHERE username = ? AND user_id = ?").get(username, session.user_id);
}


app.post("/api/register", async (req, res) => {
    const { email, password } = req.body;
    const emailMatch = email.match(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    ); // regex email verification
    if (!emailMatch) return res.status(400).json({ "message": "You must enter a valid email!" });
    const passwordMatch = password.match(/^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/);
    if (!passwordMatch)
        return res.status(400).json({ "message": "Password wrong format" })

    try {
        const hash = await bcrypt.hash(password, SALT_ROUNDS);

        db.prepare(`INSERT INTO users(email,password_hash) VALUES (?, ?)`).run(email, hash)

        res.status(200).json({ "message": "Successfully Registered" })
        console.log(`✅ Registration of user ${email} succeeded!`)
    } catch (err) {
        res.status(401).json({ "message": "Email already in use" })
    }

});

app.post("/api/login", async (req, res) => {
    const { email, password } = req.body;

    const user = db.prepare("SELECT * FROM users WHERE email = ?", { readonly: true }).get(email);
    if (!user) return res.status(401).json({ "message": "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return res.status(401).json({ "message": "Invalid credentials" });

    let cookieId = uuidv4();

    db.prepare("DELETE FROM sessions WHERE user_id = ?").run(user.id);

    db.prepare("INSERT INTO sessions (id,user_id,expires) VALUES (?, ?, datetime('now', '+1 hour'))")
        .run(cookieId, user.id);

    res.cookie("sessionId", cookieId, {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 3600000
    });
    console.log(`✅ Login of user ${email} succeeded!`)
    res.status(200).json({ "message": "Successfull Login", username: email.split("@")[0] })
})



app.post("/api/get-emails", async (req, res) => {
    if (!req.cookies.sessionId) return res.status(401).json({ "message": "Invalid Session" });
    const session = getSession(req.cookies.sessionId);
    if (!session) return res.status(401).json({ "message": "Invalid Session" });

    const { address } = req.body;

    if (!address) return res.status(400).json({ "message": "Must specify an address to read emails from" });
    let match = address.match(/[a-z0-9]{8}(?=@shadowmail\.win)/i)
    if (!match) return res.status(429).json({ "message": "Invalid Email Format" });
    const ownedAddress = getOwnedAddress(session, match[0].toLowerCase());
    if (!ownedAddress) return res.status(404).json({ message: "Address not found" });
    let mails = db.prepare("SELECT * FROM mail WHERE address_id = ?", { readonly: true }).all(ownedAddress.id)
    if (!mails) return res.status(204).json({ "message": "No mails", "mails": {} });
    res.status(200).json({ "message": "Emails read", "mails": mails })

})


app.post("/api/delete-email", async (req, res) => {
    if (!req.cookies.sessionId) return res.status(401).json({ "message": "Invalid Session" });
    const session = getSession(req.cookies.sessionId);
    if (!session) return res.status(401).json({ "message": "Invalid Session" });

    const { email } = req.body;
    if (!email) return res.status(400).json({ "message": "Must specify an email to delete" });

    db.prepare("DELETE FROM mail WHERE id = ?").run(email);
    res.status(200).json({ "message": "Deleted" + email })

})






app.post("/api/new-address", async (req, res) => {
    if (!req.cookies.sessionId) return res.status(401).json({ "message": "Invalid Session" });
    const session = getSession(req.cookies.sessionId);
    if (!session) return res.status(401).json({ "message": "Invalid Session" });

    const addresses = getAddresses(session.user_id);
    const addressAmount = addresses.length;
    if (addressAmount >= 12) return res.status(429).json({ "message": "Too many emails" });
    const user = getUser(session.user_id);
    let username;
    do { username = makeAddressUsername(); } while (db.prepare("SELECT 1 FROM address WHERE username = ?").get(username));
    const created = db.prepare("INSERT INTO address (user_id, username) VALUES (?, ?)").run(user.id, username);
    res.status(200).json({ message: "Successfully created new email for user", address: username + "@shadowmail.win", id: created.lastInsertRowid, alias: "", banner_color: "#5478a8" })
})



app.post("/api/get-addresses", async (req, res) => {
    if (!req.cookies.sessionId) return res.status(401).json({ "message": "Invalid Session" });
    const session = getSession(req.cookies.sessionId);
    if (!session) return res.status(401).json({ "message": "Invalid Session" });

    const addresses = getAddresses(session.user_id);
    let addy = {}
    let newAddresses = []
    for (addy of addresses) {
        newAddresses.push({ id: addy.id, address: addy.username + "@shadowmail.win", alias: addy.alias, banner_color: addy.banner_color })
    }
    res.status(200).json({ "message": "Successfully read all addresses", "addresses": newAddresses })
})


app.post("/api/delete-address", async (req, res) => {
    if (!req.cookies.sessionId) return res.status(401).json({ "message": "Invalid Session" });
    const session = getSession(req.cookies.sessionId);
    if (!session) return res.status(401).json({ "message": "Invalid Session" });
    const { address } = req.body;
    if (!address) return res.status(400).json({ "message": "Must specify address to delete" });

    let match = address.match(/[a-z0-9]{8}(?=@shadowmail\.win)/i)
    if (!match) return res.status(429).json({ "message": "Invalid Email Format" })
    const ownedAddress = getOwnedAddress(session, match[0].toLowerCase());
    if (!ownedAddress) return res.status(404).json({ message: "Address not found" });
    db.prepare("DELETE FROM address WHERE id = ?").run(ownedAddress.id);
    res.status(200).json({ "message": "Deleted" + address })

})

app.post("/api/session", async (req, res) => {
    if (!req.cookies.sessionId) return res.status(401).json({ "message": "Invalid Session" });
    const session = getSession(req.cookies.sessionId);
    if (!session) return res.status(401).json({ "message": "Invalid Session" });
    const user = getUser(session.user_id);
    res.status(200).json({ message: "Correct SessionId", username: user.email.split("@")[0] });
})

app.post("/api/logout", (req, res) => {
    if (req.cookies.sessionId) db.prepare("DELETE FROM sessions WHERE id = ?").run(req.cookies.sessionId);
    res.clearCookie("sessionId", { httpOnly: true, secure: true, sameSite: "none" });
    res.status(200).json({ message: "Logged out" });
});

app.post("/api/address-settings", (req, res) => {
    const session = req.cookies.sessionId && getSession(req.cookies.sessionId);
    if (!session) return res.status(401).json({ message: "Invalid Session" });
    const { id, alias, banner_color } = req.body;
    const address = db.prepare("SELECT id FROM address WHERE id = ? AND user_id = ?").get(id, session.user_id);
    if (!address) return res.status(404).json({ message: "Address not found" });
    const colors = new Set(["#5478a8", "#527a66", "#a85b5b", "#8b6ca8", "#a87a45", "#438b91", "#b05280", "#6574b8", "#738344", "#b05f3e", "#4773a0", "#9b4f4f", "#5c8d78", "#8067a8", "#a18a3d", "#557d8b"]);
    if (typeof alias !== "string" || alias.length > 40 || !colors.has(banner_color)) return res.status(400).json({ message: "Invalid address settings" });
    db.prepare("UPDATE address SET alias = ?, banner_color = ? WHERE id = ?").run(alias.trim(), banner_color, id);
    res.status(200).json({ message: "Address settings saved", alias: alias.trim(), banner_color });
});

app.post("/api/contact", async (req, res) => {
    if (!req.cookies.sessionId) return res.status(401).json({ "message": "Invalid Session" });
    const session = getSession(req.cookies.sessionId);
    if (!session) return res.status(401).json({ "message": "Invalid Session" });
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) return res.status(400).json({ "message": "Missing parameters" });

})


app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`)
})
