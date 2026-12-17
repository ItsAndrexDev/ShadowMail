<script>
  import { page, user, sessionChecked, signOut } from "../stores/page.js";
  import Icon from "./Icon.svelte";

  let menuOpen = $state(false);
  let menuEl = $state();

  const links = [
    ["features", "Features"],
    ["security", "Security"],
    ["faq", "FAQ"],
    ["about", "About"],
  ];

  function onWindowClick(event) {
    if (menuOpen && menuEl && !menuEl.contains(event.target)) menuOpen = false;
  }

  function onKey(event) {
    if (event.key === "Escape") menuOpen = false;
  }
</script>

<svelte:window onclick={onWindowClick} onkeydown={onKey} />

<header class:app={$page === "account"}>
  <div class="bar">
    <a class="brand" href="#/">
      <img src="/logo.png" alt="" width="26" height="26" />
      <span>ShadowMail</span>
    </a>

    {#if $page !== "account"}
      <nav aria-label="Main">
        {#each links as [id, label]}
          <a href="#/{id}" class:current={$page === id}>{label}</a>
        {/each}
      </nav>
    {/if}

    <div class="actions">
      {#if !$sessionChecked}
        <span class="placeholder"></span>
      {:else if $user}
        {#if $page !== "account"}
          <a class="btn btn-primary btn-sm" href="#/account">Open inbox</a>
        {/if}
        <div class="menu-wrap" bind:this={menuEl}>
          <button
            class="account-btn"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onclick={() => (menuOpen = !menuOpen)}
          >
            <span class="avatar">{$user.charAt(0).toUpperCase()}</span>
            <span class="username">{$user}</span>
            <Icon name="chevron" size={14} />
          </button>
          {#if menuOpen}
            <div class="menu" role="menu">
              <div class="menu-label">Signed in as <strong>{$user}</strong></div>
              <a role="menuitem" href="#/account" onclick={() => (menuOpen = false)}>
                <Icon name="inbox" /> Inbox
              </a>
              <button role="menuitem" onclick={() => { menuOpen = false; signOut(); }}>
                <Icon name="signout" /> Sign out
              </button>
            </div>
          {/if}
        </div>
      {:else}
        <a class="btn btn-ghost btn-sm" href="#/login">Sign in</a>
        <a class="btn btn-primary btn-sm" href="#/register">Create account</a>
      {/if}
    </div>
  </div>
</header>

<style>
  header {
    position: sticky;
    top: 0;
    z-index: 50;
    height: var(--header-h);
    background: rgba(13, 14, 16, 0.92);
    backdrop-filter: saturate(140%) blur(8px);
    border-bottom: 1px solid var(--line);
  }

  .bar {
    display: flex;
    align-items: center;
    gap: 32px;
    height: 100%;
    max-width: 1120px;
    margin: 0 auto;
    padding: 0 24px;
  }

  header.app .bar {
    max-width: none;
    padding: 0 16px;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 600;
    font-size: 15px;
    letter-spacing: -0.01em;
    text-decoration: none;
  }

  nav {
    display: flex;
    gap: 4px;
  }

  nav a {
    padding: 6px 10px;
    border-radius: var(--radius);
    font-size: 14px;
    color: var(--text-2);
    text-decoration: none;
    transition: color 120ms ease, background-color 120ms ease;
  }

  nav a:hover,
  nav a.current {
    color: var(--text);
  }

  nav a.current {
    background: var(--surface-2);
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-left: auto;
  }

  .placeholder {
    width: 160px;
  }

  .menu-wrap {
    position: relative;
  }

  .account-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 34px;
    padding: 0 8px 0 4px;
    border-radius: var(--radius);
    color: var(--text-2);
    font-size: 14px;
    transition: background-color 120ms ease;
  }

  .account-btn:hover,
  .account-btn[aria-expanded="true"] {
    background: var(--surface-3);
    color: var(--text);
  }

  .avatar {
    display: grid;
    place-items: center;
    width: 26px;
    height: 26px;
    border-radius: var(--radius-sm);
    background: var(--surface-3);
    border: 1px solid var(--line-strong);
    color: var(--text);
    font-size: 12px;
    font-weight: 600;
  }

  .username {
    max-width: 160px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--text);
  }

  .menu {
    position: absolute;
    top: calc(100% + 6px);
    right: 0;
    min-width: 220px;
    padding: 4px;
    background: var(--surface-2);
    border: 1px solid var(--line-strong);
    border-radius: var(--radius);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
  }

  .menu-label {
    padding: 8px 10px 10px;
    margin-bottom: 4px;
    border-bottom: 1px solid var(--line);
    font-size: 12.5px;
    color: var(--text-3);
  }

  .menu-label strong {
    color: var(--text-2);
    font-weight: 500;
  }

  .menu a,
  .menu button {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 8px 10px;
    border-radius: var(--radius-sm);
    font-size: 14px;
    text-align: left;
    text-decoration: none;
    color: var(--text);
  }

  .menu a:hover,
  .menu button:hover {
    background: var(--surface-3);
  }

  @media (max-width: 860px) {
    nav {
      display: none;
    }
  }

  @media (max-width: 520px) {
    .bar {
      gap: 12px;
      padding: 0 16px;
    }

    .username {
      display: none;
    }

    .brand span {
      display: none;
    }
  }
</style>
