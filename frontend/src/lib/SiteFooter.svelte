<script>
  import Icon from "./Icon.svelte";

  const groups = [
    ["Product", [["features", "Features"], ["security", "Security"], ["faq", "FAQ"]]],
    ["Company", [["about", "About"], ["contact", "Contact"]]],
    ["Legal", [["privacypolicy", "Privacy policy"], ["tos", "Terms of service"], ["gdpr", "GDPR"]]],
  ];
</script>

<footer>
  <div class="container">
    <div class="top">
      <div class="about">
        <a class="brand" href="#/">
          <img src="/logo.png" alt="" width="22" height="22" />
          <span>ShadowMail</span>
        </a>
        <p>Disposable receive-only addresses, managed from one account.</p>
      </div>

      {#each groups as [title, links]}
        <div class="group">
          <h2>{title}</h2>
          <ul>
            {#each links as [id, label]}
              <li><a href="#/{id}">{label}</a></li>
            {/each}
          </ul>
        </div>
      {/each}
    </div>

    <div class="bottom">
      <span>© {new Date().getFullYear()} ShadowMail</span>
      <a href="https://github.com/ItsAndrexDev" target="_blank" rel="noopener noreferrer" class="gh">
        <Icon name="github" size={15} />
        Source on GitHub
      </a>
    </div>
  </div>
</footer>

<style>
  footer {
    margin-top: auto;
    border-top: 1px solid var(--line);
    padding: 48px 0 28px;
    font-size: 14px;
  }

  .top {
    display: grid;
    grid-template-columns: 2fr repeat(3, 1fr);
    gap: 32px;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    text-decoration: none;
  }

  .about p {
    margin-top: 12px;
    max-width: 280px;
    color: var(--text-3);
  }

  h2 {
    margin-bottom: 12px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-3);
  }

  ul {
    display: grid;
    gap: 8px;
  }

  .group a,
  .gh {
    color: var(--text-2);
    text-decoration: none;
    transition: color 120ms ease;
  }

  .group a:hover,
  .gh:hover {
    color: var(--text);
  }

  .bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    margin-top: 40px;
    padding-top: 20px;
    border-top: 1px solid var(--line);
    font-size: 13px;
    color: var(--text-3);
  }

  .gh {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  @media (max-width: 760px) {
    .top {
      grid-template-columns: 1fr 1fr;
    }

    .about {
      grid-column: 1 / -1;
    }
  }
</style>
