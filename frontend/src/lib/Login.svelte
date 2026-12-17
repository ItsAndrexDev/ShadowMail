<script>
  import { post, readJson, user, go } from "../stores/page.js";

  const EMAIL = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  let email = $state("");
  let password = $state("");
  let error = $state("");
  let busy = $state(false);

  async function submit(event) {
    event.preventDefault();
    error = "";
    if (!EMAIL.test(email)) {
      error = "Enter a valid email address.";
      return;
    }
    if (!password) {
      error = "Enter your password.";
      return;
    }

    busy = true;
    const res = await post("/login", { email, password });
    busy = false;

    if (!res) {
      error = "Could not reach the server. Try again in a moment.";
      return;
    }
    if (!res.ok) {
      error = "That email and password don't match an account.";
      return;
    }

    const data = await readJson(res);
    user.set(data?.username ?? email.split("@")[0]);
    go("account");
  }
</script>

<div class="auth">
  <div class="panel">
    <h1>Sign in</h1>
    <p class="sub">Welcome back. Your addresses are where you left them.</p>

    <form onsubmit={submit} novalidate>
      <div class="field">
        <label for="login-email">Email</label>
        <input
          id="login-email"
          class="input"
          type="email"
          autocomplete="email"
          bind:value={email}
          aria-invalid={Boolean(error) && !EMAIL.test(email)}
        />
      </div>

      <div class="field">
        <label for="login-password">Password</label>
        <input
          id="login-password"
          class="input"
          type="password"
          autocomplete="current-password"
          bind:value={password}
        />
      </div>

      {#if error}
        <p class="error" role="alert">{error}</p>
      {/if}

      <button class="btn btn-primary btn-lg btn-block" type="submit" disabled={busy}>
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>

    <p class="switch">No account yet? <a href="#/register">Create one</a></p>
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
