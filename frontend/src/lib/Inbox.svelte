<script>
  import { selectedAddress, selectedMailId, addressesLoaded, copyText } from "../stores/page.js";
  import { refreshAddress, clearAddress } from "./mailbox.js";
  import { shortDate, senderName } from "./format.js";
  import Icon from "./Icon.svelte";

  let { onopen, onback } = $props();

  let confirming = $state(false);
  let refreshing = $state(false);

  const address = $derived($selectedAddress);
  const mails = $derived(address?.mails ?? []);

  $effect(() => {
    address?.id;
    confirming = false;
  });

  async function refresh() {
    refreshing = true;
    await refreshAddress(address);
    refreshing = false;
  }

  async function clear() {
    confirming = false;
    await clearAddress(address);
  }
</script>

<section class="pane-list">
  <header class="head">
    <button class="icon-btn back" aria-label="All addresses" onclick={onback}>
      <Icon name="back" />
    </button>

    {#if address}
      <div class="who">
        <div class="title-row">
          <span class="swatch" style="background:{address.color}"></span>
          <h1>{address.alias || "Inbox"}</h1>
        </div>
        <button class="address" onclick={() => copyText(address.email)} title="Copy address">
          <span class="mono">{address.email}</span>
          <Icon name="copy" size={13} />
        </button>
      </div>

      <div class="tools">
        <button class="icon-btn" aria-label="Check for new mail" onclick={refresh} disabled={refreshing}>
          <span class:spin={refreshing}><Icon name="refresh" /></span>
        </button>
        <button
          class="icon-btn"
          aria-label="Delete all messages"
          onclick={() => (confirming = true)}
          disabled={!mails.length}
        >
          <Icon name="trash" />
        </button>
      </div>
    {:else}
      <div class="who"><h1>Inbox</h1></div>
    {/if}
  </header>

  {#if confirming}
    <div class="confirm" role="alertdialog" aria-label="Delete all messages">
      <span>Delete all {mails.length} message{mails.length === 1 ? "" : "s"} in this inbox?</span>
      <div class="confirm-actions">
        <button class="btn btn-sm cancel" onclick={() => (confirming = false)}>Cancel</button>
        <button class="btn btn-danger-solid btn-sm" onclick={clear}>Delete all</button>
      </div>
    </div>
  {/if}

  <div class="scroll">
    {#if !$addressesLoaded}
      <div class="skeleton" aria-hidden="true">
        {#each [0, 1, 2, 3] as _}
          <div class="sk-row"><span class="sk sk-a"></span><span class="sk sk-b"></span></div>
        {/each}
      </div>
    {:else if !address}
      <div class="empty">
        <h2>No address selected</h2>
        <p>Create an address in the sidebar to start receiving mail.</p>
      </div>
    {:else if !mails.length}
      <div class="empty">
        <h2>Nothing here yet</h2>
        <p>Mail sent to <span class="mono">{address.email}</span> appears here within a few seconds.</p>
      </div>
    {:else}
      <ul>
        {#each mails as mail (mail.id)}
          <li>
            <button class="mail" class:active={mail.id === $selectedMailId} onclick={() => onopen(mail.id)}>
              <span class="top">
                <span class="from">{senderName(mail.sender)}</span>
                <time>{shortDate(mail.created_at)}</time>
              </span>
              <span class="subject">{mail.subject || "(no subject)"}</span>
            </button>
          </li>
        {/each}
      </ul>
    {/if}
  </div>
</section>

<style>
  .pane-list {
    display: flex;
    flex-direction: column;
    border-right: 1px solid var(--line);
  }

  .head {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 14px 12px 14px 16px;
    border-bottom: 1px solid var(--line);
  }

  .back {
    display: none;
    margin: 2px 0 0 -8px;
  }

  .who {
    flex: 1;
    min-width: 0;
  }

  .title-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .swatch {
    width: 8px;
    height: 8px;
    flex: none;
    border-radius: 2px;
  }

  h1 {
    font-size: 16px;
    font-weight: 600;
    letter-spacing: -0.01em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .address {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    max-width: 100%;
    margin-top: 2px;
    padding: 2px 4px;
    margin-left: -4px;
    border-radius: var(--radius-sm);
    font-size: 12.5px;
    color: var(--text-3);
  }

  .address span {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .address:hover {
    color: var(--text);
    background: var(--surface-2);
  }

  .tools {
    display: flex;
    gap: 2px;
  }

  .tools .icon-btn:disabled {
    opacity: 0.4;
  }

  .spin {
    display: grid;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  .confirm {
    display: grid;
    gap: 10px;
    padding: 12px 16px;
    background: #1a1211;
    border-bottom: 1px solid var(--danger-line);
    font-size: 13.5px;
  }

  .confirm-actions {
    display: flex;
    justify-content: flex-end;
    gap: 6px;
  }

  .cancel {
    color: var(--text-2);
  }

  .cancel:hover {
    color: var(--text);
    background: var(--surface-3);
  }

  .scroll {
    flex: 1;
    overflow-y: auto;
  }

  .mail {
    display: grid;
    gap: 2px;
    width: 100%;
    padding: 12px 16px;
    border-bottom: 1px solid var(--line);
    text-align: left;
    transition: background-color 120ms ease;
  }

  .mail:hover {
    background: var(--surface);
  }

  .mail.active {
    background: var(--surface-2);
    box-shadow: inset 2px 0 0 var(--text-2);
  }

  .top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
  }

  .from {
    font-size: 14px;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  time {
    flex: none;
    font-size: 12px;
    color: var(--text-3);
    font-variant-numeric: tabular-nums;
  }

  .subject {
    font-size: 13.5px;
    color: var(--text-2);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .empty {
    padding: 48px 24px;
    text-align: center;
  }

  .empty h2 {
    font-size: 14px;
    font-weight: 600;
  }

  .empty p {
    max-width: 280px;
    margin: 6px auto 0;
    font-size: 13.5px;
    color: var(--text-3);
    overflow-wrap: anywhere;
  }

  .sk-row {
    display: grid;
    gap: 8px;
    padding: 16px;
    border-bottom: 1px solid var(--line);
  }

  .sk {
    height: 10px;
    border-radius: 3px;
    background: var(--surface-2);
  }

  .sk-a {
    width: 40%;
  }

  .sk-b {
    width: 75%;
  }

  @media (max-width: 760px) {
    .back {
      display: inline-grid;
    }
  }
</style>
