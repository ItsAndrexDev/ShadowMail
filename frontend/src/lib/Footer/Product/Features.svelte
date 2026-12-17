<script>
  import Doc from "../../Doc.svelte";

  const features = [
    ["End-to-End Encryption", "Your emails are encrypted on your device and can only be decrypted by the intended recipient. Not even we can read your messages."],
    ["Anonymous Accounts", "No personal information required. Create accounts with just an email without any identifying data."],
    ["Tor Integration", "Built-in Tor support ensures your IP address and location remain hidden, providing an additional layer of anonymity."],
    ["Self-Destructing Messages", "Every email ever recieved self-deletes after 10 days, ensuring your data remains safe."],
    ["Zero-Knowledge Architecture", "We can't access your data even if we wanted to. Your privacy is protected by design, not just policy."],
    ["Cross-Platform Access", "Access your secure email from any device - web, mobile, or desktop. Your privacy goes wherever you go."],
    ["No Tracking", "We don't track your activity, log your IP address, or collect analytics. Your usage patterns stay private."],
    ["Secure Storage", "All stored data is encrypted at rest. Your emails remain protected even if our servers were compromised."],
    ["Military Grade Encryption", "We use AES-256 for symmetric encryption, RSA-4096 for asymmetric encryption, and SHA-512 for hashing. All industry-standard, military-grade encryption."],
  ];
</script>

<Doc title="Features" lede="Everything you need to keep your communications secure and anonymous.">
  <ol class="features">
    {#each features as [title, text], i}
      <li>
        <span class="n">{String(i + 1).padStart(2, "0")}</span>
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
      </li>
    {/each}
  </ol>
</Doc>

<style>
  .features {
    border-top: 1px solid var(--line-strong);
  }

  li {
    display: grid;
    grid-template-columns: 48px 1fr;
    padding: 20px 0;
    border-bottom: 1px solid var(--line);
  }

  .n {
    padding-top: 2px;
    font-family: var(--mono);
    font-size: 12.5px;
    color: var(--text-3);
  }

  h2 {
    font-weight: 600;
    font-size: 16px;
    margin-bottom: 4px;
  }

  p {
    color: var(--text-2);
  }
</style>
