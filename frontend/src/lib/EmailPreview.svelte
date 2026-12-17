<script>
  import { selectedAddress, selectedMail, addressesLoaded } from "../stores/page.js";
  import { deleteMail } from "./mailbox.js";
  import { fullDate } from "./format.js";
  import Icon from "./Icon.svelte";

  let { onback } = $props();

  let frame = $state();
  let frameHeight = $state(0);
  let observer;

  const mail = $derived($selectedMail);
  const address = $derived($selectedAddress);

  const srcdoc = $derived(
    mail
      ? `<!doctype html><html><head><meta charset="utf-8"><base target="_blank"><style>
html,body{margin:0;padding:0;background:#fff;color:#1c1d20;overflow:hidden}
body{padding:28px 32px;font:15px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;word-wrap:break-word}
img{max-width:100%;height:auto}
table{max-width:100%}
a{color:#1d5fb8}
pre{white-space:pre-wrap}
</style></head><body>${mail.body}</body></html>`
      : "",
  );

  function measure() {
    const doc = frame?.contentDocument;
    if (doc?.documentElement) frameHeight = doc.documentElement.scrollHeight;
  }

  function onLoad() {
    observer?.disconnect();
    measure();
    const doc = frame?.contentDocument;
    if (doc?.documentElement && "ResizeObserver" in window) {
      observer = new ResizeObserver(measure);
      observer.observe(doc.documentElement);
    }
  }

  $effect(() => () => observer?.disconnect());

  async function remove() {
    await deleteMail(address, mail.id);
    onback();
  }
</script>

<section class="pane-reader">
  {#if mail}
    <div class="bar">
      <button class="icon-btn back" aria-label="Back to messages" onclick={onback}>
        <Icon name="back" />
      </button>
      <button class="btn btn-sm btn-ghost delete" onclick={remove}>
        <Icon name="trash" size={14} /> Delete
      </button>
    </div>

    <div class="scroll">
      <div class="message">
        <h1>{mail.subject || "(no subject)"}</h1>
        <dl class="meta">
          <div><dt>From</dt><dd>{mail.sender}</dd></div>
          <div>
            <dt>To</dt>
            <dd>
              <span class="mono">{address?.email}</span>
              {#if address?.alias}<span class="alias">{address.alias}</span>{/if}
            </dd>
          </div>
          <div><dt>Date</dt><dd>{fullDate(mail.created_at)}</dd></div>
        </dl>

        <div class="sheet">
          {#key mail.id}
            <iframe
              bind:this={frame}
              title="Message body"
              {srcdoc}
              sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              style="height:{frameHeight || 200}px"
              onload={onLoad}
            ></iframe>
          {/key}
        </div>
      </div>
    </div>
  {:else}
    <div class="idle">
      {#if $addressesLoaded && address?.mails.length}
        <p>Select a message to read it.</p>
      {:else if $addressesLoaded}
        <p>Messages you open will show here.</p>
      {/if}
    </div>
  {/if}
</section>

<style>
  .pane-reader {
    display: flex;
    flex-direction: column;
    background: var(--bg);
  }

  .bar {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    height: 52px;
    padding: 0 16px;
    border-bottom: 1px solid var(--line);
  }

  .back {
    display: none;
    margin-right: auto;
    margin-left: -8px;
  }

  .delete:hover {
    color: var(--danger);
    border-color: var(--danger-line);
  }

  .scroll {
    flex: 1;
    overflow-y: auto;
  }

  .message {
    max-width: 860px;
    margin: 0 auto;
    padding: 28px 32px 48px;
  }

  h1 {
    font-size: 22px;
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.25;
    overflow-wrap: anywhere;
  }

  .meta {
    display: grid;
    gap: 4px;
    margin: 18px 0 24px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--line);
    font-size: 13.5px;
  }

  .meta div {
    display: grid;
    grid-template-columns: 56px minmax(0, 1fr);
  }

  dt {
    color: var(--text-3);
  }

  dd {
    color: var(--text-2);
    overflow-wrap: anywhere;
  }

  .alias {
    margin-left: 8px;
    padding: 1px 6px;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-sm);
    font-size: 12px;
    color: var(--text-3);
  }

  .sheet {
    background: #fff;
    border-radius: var(--radius);
    overflow: hidden;
  }

  iframe {
    width: 100%;
    border: 0;
  }

  .idle {
    flex: 1;
    display: grid;
    place-items: center;
    padding: 24px;
    font-size: 13.5px;
    color: var(--text-3);
  }

  @media (max-width: 1180px) {
    .back {
      display: inline-grid;
    }
  }

  @media (max-width: 760px) {
    .message {
      padding: 20px 16px 40px;
    }
  }
</style>
