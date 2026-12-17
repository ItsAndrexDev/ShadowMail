<script>
  import { user } from "../stores/page.js";

  const sampleAddresses = [
    { name: "Shopping", email: "q7m2x9ka@shadowmail.win", color: "#a87a45", count: 3, active: true },
    { name: "Newsletters", email: "c4n8w1te@shadowmail.win", color: "#5478a8", count: 12 },
    { name: "Forum sign-ups", email: "h2p6r0vd@shadowmail.win", color: "#527a66", count: 1 },
    { name: "b9k3s5um", email: "b9k3s5um@shadowmail.win", color: "#8b6ca8", count: 0 },
  ];

  const sampleMail = [
    { from: "Order Desk", subject: "Your order has shipped", time: "14:02", active: true },
    { from: "Account Team", subject: "Confirm your email address", time: "11:47" },
    { from: "Weekly Digest", subject: "Five things worth reading this week", time: "Mon" },
  ];

  const steps = [
    ["Create an account", "One login holds every address you make. Nothing else about you is needed."],
    ["Generate an address", "Each one is random, works immediately and can be named and colour-coded."],
    ["Read, then throw it away", "Mail shows up within seconds. Delete the address and its mail goes with it."],
  ];

  const details = [
    ["Addresses", "Up to 12 per account, active at the same time"],
    ["Retention", "Each message is deleted 10 days after it arrives"],
    ["Organisation", "Name addresses and pick from 16 label colours"],
    ["Rendering", "HTML mail is shown in a sandboxed frame with scripts disabled"],
    ["Cost", "Free"],
    ["Source", "Open source and published on GitHub"],
  ];
</script>

<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <h1>Hand out an address.<br />Keep your real one.</h1>
      <p>
        ShadowMail gives you up to twelve receive-only addresses under one account. Use them for
        sign-ups, trials and anything else you don't fully trust, then delete them when you're done.
      </p>
      <div class="cta">
        {#if $user}
          <a class="btn btn-primary btn-lg" href="#/account">Open inbox</a>
        {:else}
          <a class="btn btn-primary btn-lg" href="#/register">Create account</a>
          <a class="btn btn-ghost btn-lg" href="#/login">Sign in</a>
        {/if}
      </div>
    </div>

    <div class="preview" aria-hidden="true">
      <div class="preview-side">
        <div class="preview-label">Addresses <span>4/12</span></div>
        {#each sampleAddresses as a}
          <div class="p-addr" class:active={a.active}>
            <span class="swatch" style="background:{a.color}"></span>
            <span class="p-addr-text">
              <span class="p-name" class:mono={a.name === a.email.split("@")[0]}>{a.name}</span>
            </span>
            {#if a.count}<span class="p-count">{a.count}</span>{/if}
          </div>
        {/each}
      </div>
      <div class="preview-list">
        <div class="preview-head">
          <div class="p-title">Shopping</div>
          <div class="p-email mono">q7m2x9ka@shadowmail.win</div>
        </div>
        {#each sampleMail as m}
          <div class="p-mail" class:active={m.active}>
            <div class="p-mail-top"><span>{m.from}</span><span class="p-time">{m.time}</span></div>
            <div class="p-subject">{m.subject}</div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<section class="band">
  <div class="container">
    <h2>How it works</h2>
    <ol class="steps">
      {#each steps as [title, text], i}
        <li>
          <span class="step-n">{String(i + 1).padStart(2, "0")}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      {/each}
    </ol>
  </div>
</section>

<section class="band">
  <div class="container split">
    <div>
      <h2>The details</h2>
      <p class="muted">What you get with an account. No tiers, no upsell.</p>
    </div>
    <dl class="specs">
      {#each details as [term, desc]}
        <div><dt>{term}</dt><dd>{desc}</dd></div>
      {/each}
    </dl>
  </div>
</section>

{#if !$user}
  <section class="band closing">
    <div class="container closing-row">
      <h2>Your inbox doesn't have to be everyone's business.</h2>
      <a class="btn btn-primary btn-lg" href="#/register">Create account</a>
    </div>
  </section>
{/if}

<style>
  .hero {
    padding: 88px 0 96px;
    border-bottom: 1px solid var(--line);
  }

  .hero-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
    gap: 64px;
    align-items: center;
  }

  h1 {
    font-size: clamp(34px, 5vw, 52px);
    font-weight: 600;
    line-height: 1.06;
    letter-spacing: -0.035em;
  }

  .hero-copy p {
    max-width: 460px;
    margin-top: 20px;
    font-size: 17px;
    color: var(--text-2);
  }

  .cta {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 32px;
  }

  .preview {
    display: grid;
    grid-template-columns: 190px 1fr;
    min-height: 320px;
    background: var(--surface);
    border: 1px solid var(--line-strong);
    border-radius: 8px;
    overflow: hidden;
    font-size: 13px;
    user-select: none;
  }

  .preview-side {
    padding: 14px 8px;
    border-right: 1px solid var(--line);
  }

  .preview-label {
    display: flex;
    justify-content: space-between;
    padding: 0 8px 10px;
    font-size: 12px;
    font-weight: 500;
    color: var(--text-3);
  }

  .p-addr {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px;
    border-radius: var(--radius-sm);
    color: var(--text-2);
  }

  .p-addr.active {
    background: var(--surface-3);
    color: var(--text);
  }

  .swatch {
    width: 8px;
    height: 8px;
    flex: none;
    border-radius: 2px;
  }

  .p-addr-text {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .p-count {
    font-size: 11.5px;
    color: var(--text-3);
  }

  .preview-head {
    padding: 14px 16px 12px;
    border-bottom: 1px solid var(--line);
  }

  .p-title {
    font-weight: 600;
    font-size: 14px;
  }

  .p-email {
    margin-top: 2px;
    font-size: 12px;
    color: var(--text-3);
  }

  .p-mail {
    padding: 12px 16px;
    border-bottom: 1px solid var(--line);
  }

  .p-mail.active {
    background: var(--surface-2);
    box-shadow: inset 2px 0 0 var(--text-2);
  }

  .p-mail-top {
    display: flex;
    justify-content: space-between;
    font-weight: 500;
  }

  .p-time {
    font-weight: 400;
    font-size: 12px;
    color: var(--text-3);
  }

  .p-subject {
    margin-top: 2px;
    color: var(--text-2);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .band {
    padding: 80px 0;
    border-bottom: 1px solid var(--line);
  }

  h2 {
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }

  .muted {
    margin-top: 8px;
    color: var(--text-2);
  }

  .steps {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 32px;
    border-top: 1px solid var(--line-strong);
  }

  .steps li {
    padding: 24px 32px 0 0;
  }

  .steps li + li {
    padding-left: 32px;
    border-left: 1px solid var(--line);
  }

  .step-n {
    font-family: var(--mono);
    font-size: 12.5px;
    color: var(--text-3);
  }

  .steps h3 {
    margin-top: 12px;
    font-size: 16px;
    font-weight: 600;
  }

  .steps p {
    margin-top: 6px;
    color: var(--text-2);
  }

  .split {
    display: grid;
    grid-template-columns: 1fr 1.6fr;
    gap: 64px;
  }

  .specs {
    border-top: 1px solid var(--line-strong);
  }

  .specs div {
    display: grid;
    grid-template-columns: 160px 1fr;
    gap: 16px;
    padding: 14px 0;
    border-bottom: 1px solid var(--line);
  }

  .specs dt {
    color: var(--text-3);
  }

  .closing {
    border-bottom: 0;
  }

  .closing-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .closing h2 {
    max-width: 520px;
  }

  @media (max-width: 960px) {
    .hero {
      padding: 56px 0 64px;
    }

    .hero-grid,
    .split {
      grid-template-columns: 1fr;
      gap: 40px;
    }

    .steps {
      grid-template-columns: 1fr;
    }

    .steps li,
    .steps li + li {
      padding: 20px 0;
      border-left: 0;
      border-bottom: 1px solid var(--line);
    }
  }

  @media (max-width: 560px) {
    .preview {
      grid-template-columns: 1fr;
    }

    .preview-side {
      display: none;
    }

    .specs div {
      grid-template-columns: 1fr;
      gap: 2px;
    }

    .closing-row {
      flex-direction: column;
      align-items: flex-start;
    }
  }
</style>
