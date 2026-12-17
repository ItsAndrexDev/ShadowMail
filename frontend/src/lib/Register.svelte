<script>
  import { post, readJson, user, go, toast } from "../stores/page.js";
  import Icon from "./Icon.svelte";

  const EMAIL = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const PASSWORD = /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/;

  let email = $state("");
  let password = $state("");
  let confirm = $state("");
  let error = $state("");
  let busy = $state(false);

  const rules = $derived([
    ["8 to 16 characters, no spaces", /^\S{8,16}$/.test(password)],
    ["An uppercase and a lowercase letter", /[A-Z]/.test(password) && /[a-z]/.test(password)],
    ["A number", /\d/.test(password)],
    ["A symbol such as ! ? # or @", /[^\w\d\s:]/.test(password)],
  ]);

  async function submit(event) {
    event.preventDefault();
    error = "";
    if (!EMAIL.test(email)) {
      error = "Enter a valid email address.";
      return;
    }
    if (!PASSWORD.test(password)) {
      error = "Your password doesn't meet every requirement yet.";
      return;
    }
    if (password !== confirm) {
      error = "The passwords don't match.";
      return;
    }

    busy = true;
    const res = await post("/register", { email, password });
    if (!res) {
      busy = false;
      error = "Could not reach the server. Try again in a moment.";
      return;
    }
    if (!res.ok) {
      busy = false;
      error = res.status === 401 ? "An account with this email already exists." : "Could not create the account.";
      return;
    }

    const login = await post("/login", { email, password });
    busy = false;
    if (login?.ok) {
      const data = await readJson(login);
      user.set(data?.username ?? email.split("@")[0]);
      toast("Account created");
      go("account");
    } else {
      toast("Account created. Sign in to continue.");
      go("login");
    }
  }
</script>

<div class="auth">
  <div class="panel">
    <h1>Create account</h1>
    <p class="sub">Your email is only used to sign in. It isn't linked to the addresses you hand out.</p>

    <form onsubmit={submit} novalidate>
      <div class="field">
        <label for="reg-email">Email</label>
        <input id="reg-email" class="input" type="email" autocomplete="email" bind:value={email} />
      </div>

      <div class="field">
        <label for="reg-password">Password</label>
        <input
          id="reg-password"
          class="input"
          type="password"
          autocomplete="new-password"
          maxlength="16"
          bind:value={password}
          aria-describedby="password-rules"
        />
        <ul class="rules" id="password-rules">
          {#each rules as [label, met]}
            <li class:met>
              <span class="mark"><Icon name={met ? "check" : "close"} size={12} /></span>
              {label}
            </li>
          {/each}
        </ul>
      </div>

      <div class="field">
        <label for="reg-confirm">Confirm password</label>
        <input
          id="reg-confirm"
          class="input"
          type="password"
          autocomplete="new-password"
          maxlength="16"
          bind:value={confirm}
          aria-invalid={confirm.length > 0 && confirm !== password}
        />
      </div>

      {#if error}
        <p class="error" role="alert">{error}</p>
      {/if}

      <button class="btn btn-primary btn-lg btn-block" type="submit" disabled={busy}>
        {busy ? "Creating account…" : "Create account"}
      </button>
    </form>

    <p class="switch">Already have an account? <a href="#/login">Sign in</a></p>
  </div>
</div>

<style>
  .auth {
    flex: 1;
    display: grid;
    place-items: center;
    padding: 64px 24px 96px;
  }

  .panel {
    width: 100%;
    max-width: 380px;
  }

  h1 {
    font-size: 26px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }

  .sub {
    margin-top: 6px;
    color: var(--text-2);
  }

  form {
    display: grid;
    gap: 18px;
    margin-top: 32px;
  }

  .rules {
    display: grid;
    gap: 4px;
    margin-top: 6px;
    font-size: 13px;
    color: var(--text-3);
  }

  .rules li {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .rules li.met {
    color: var(--text-2);
  }

  .mark {
    display: grid;
    place-items: center;
    width: 16px;
    height: 16px;
    border-radius: 3px;
    border: 1px solid var(--line-strong);
  }

  .met .mark {
    border-color: transparent;
    background: #1d2a20;
    color: var(--ok);
  }

  .error {
    padding: 10px 12px;
    border: 1px solid var(--danger-line);
    border-radius: var(--radius);
    background: #1b100f;
    color: #f0a39c;
    font-size: 13.5px;
  }

  .switch {
    margin-top: 24px;
    padding-top: 20px;
    border-top: 1px solid var(--line);
    font-size: 14px;
    color: var(--text-2);
  }

  .switch a {
    color: var(--text);
    text-underline-offset: 3px;
  }
</style>
