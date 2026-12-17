import { writable, derived } from "svelte/store";

const API = "/api";

export const PAGES = [
  "home",
  "login",
  "register",
  "account",
  "features",
  "security",
  "faq",
  "about",
  "contact",
  "privacypolicy",
  "tos",
  "gdpr",
];

function pageFromHash() {
  const name = location.hash.replace(/^#\/?/, "");
  return PAGES.includes(name) ? name : "home";
}

export const page = writable(pageFromHash());

window.addEventListener("hashchange", () => {
  page.set(pageFromHash());
  window.scrollTo(0, 0);
});

export function go(name) {
  const target = name === "home" ? "#/" : `#/${name}`;
  if (location.hash === target) {
    page.set(pageFromHash());
    return;
  }
  location.hash = target;
}

export const user = writable(null);
export const sessionChecked = writable(false);

export const addresses = writable([]);
export const addressesLoaded = writable(false);
export const selectedAddressId = writable(null);
export const selectedMailId = writable(null);

export const selectedAddress = derived(
  [addresses, selectedAddressId],
  ([$addresses, $id]) => $addresses.find((a) => a.id === $id) ?? null,
);

export const selectedMail = derived(
  [selectedAddress, selectedMailId],
  ([$address, $id]) => $address?.mails.find((m) => m.id === $id) ?? null,
);

export const toasts = writable([]);
let toastSeq = 0;

export function toast(message, kind = "info", seconds = 3) {
  const id = ++toastSeq;
  toasts.update((list) => [...list.slice(-2), { id, message, kind }]);
  setTimeout(() => dismissToast(id), seconds * 1000);
}

export function dismissToast(id) {
  toasts.update((list) => list.filter((t) => t.id !== id));
}

export async function post(path, body = {}) {
  try {
    return await fetch(API + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      credentials: "include",
    });
  } catch {
    return null;
  }
}

export async function readJson(res) {
  try {
    return await res.json();
  } catch {
    return null;
  }
}

export async function checkSession() {
  const res = await post("/session");
  if (res?.ok) {
    const data = await readJson(res);
    user.set(data?.username ?? "account");
  }
  sessionChecked.set(true);
}

function resetMailbox() {
  addresses.set([]);
  addressesLoaded.set(false);
  selectedAddressId.set(null);
  selectedMailId.set(null);
}

export async function signOut() {
  await post("/logout");
  user.set(null);
  resetMailbox();
  go("home");
}

export function sessionExpired() {
  user.set(null);
  resetMailbox();
  toast("Your session has ended. Sign in again.", "error", 4);
  go("login");
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    toast("Copied to clipboard");
  } catch {
    toast("Could not copy to clipboard", "error");
  }
}
