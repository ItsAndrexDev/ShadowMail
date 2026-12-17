<script>
  import Doc from "../../Doc.svelte";
  import Icon from "../../Icon.svelte";

  const channels = [
    ["General inquiries", "General questions and support", "support@shadowmail.com"],
    ["Security issues", "Report vulnerabilities responsibly", "security@shadowmail.com"],
    ["Legal matters", "Terms, compliance and legal requests", "legal@shadowmail.com"],
    ["Business and partnerships", "Collaboration opportunities", "business@shadowmail.com"],
  ];
</script>

<Doc
  title="Contact"
  lede="Questions, suggestions or security concerns. Write to the address that fits and we'll get back to you, typically within 24 to 48 hours."
>
  <ul class="channels">
    {#each channels as [title, desc, email]}
      <li>
        <div>
          <h2>{title}</h2>
          <p>{desc}</p>
        </div>
        <a class="mono" href="mailto:{email}">{email}</a>
      </li>
    {/each}
    <li>
      <div>
        <h2>Code and issues</h2>
        <p>Bug reports and feature requests</p>
      </div>
      <a href="https://github.com/ItsAndrexDev" target="_blank" rel="noopener noreferrer" class="gh">
        GitHub <Icon name="external" size={13} />
      </a>
    </li>
  </ul>
</Doc>

<style>
  .channels {
    border-top: 1px solid var(--line-strong);
  }

  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding: 18px 0;
    border-bottom: 1px solid var(--line);
  }

  h2 {
    font-weight: 600;
    font-size: 15px;
    margin: 0;
  }

  p {
    color: var(--text-2);
    margin-top: 2px;
    font-size: 14px;
  }

  a {
    flex: none;
    color: var(--text);
    text-underline-offset: 3px;
  }

  .gh {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  @media (max-width: 560px) {
    li {
      flex-direction: column;
      align-items: flex-start;
      gap: 6px;
    }
  }
</style>
