<script>
  import Doc from "../../Doc.svelte";
  import Icon from "../../Icon.svelte";

  const faqs = [
    {
      category: "Getting Started",
      questions: [
        ["How do I create an account?", "Click the 'Get Started' button and follow the simple registration process. No personal information is required - just choose a username and password."],
        ["Is ShadowMail really free?", "Yes! ShadowMail is completely free! Unlimited Addresses, Unlimited Emails."],
        ["What devices can I use ShadowMail on?", "ShadowMail works on any device with a web browser."],
      ],
    },
    {
      category: "Privacy & Security",
      questions: [
        ["How does end-to-end encryption work?", "Your emails are encrypted on your device before being sent. Only the intended recipient can decrypt them. Even we cannot read your encrypted messages."],
        ["Do you log my IP address?", "No. We do not log IP addresses or track your activity. Your privacy is protected by design."],
        ["What data do you collect?", "We collect minimal data necessary for the service to function: your username, encrypted mailbox data, and payment information if you subscribe to a paid plan. We never sell or share your data."],
        ["Can government agencies access my emails?", "Due to our zero-knowledge architecture and Swiss jurisdiction, we cannot provide access to your encrypted emails even if legally compelled. We have nothing to hand over."],
      ],
    },
    {
      category: "Features",
      questions: [
        ["What is a self-destructing message?", "You can set an expiration time for your emails. After the specified period, the message is automatically and permanently deleted from both sender and recipient inboxes."],
        ["Do you support email aliases?", "Soon! Create multiple email addresses that all forward to your main inbox. Perfect for compartmentalizing your online identity."],
      ],
    },
    {
      category: "Technical",
      questions: [
        ["What encryption standards do you use?", "We use AES-256 for symmetric encryption, RSA-4096 for asymmetric encryption, and SHA-512 for hashing. All industry-standard, military-grade encryption."],
        ["What happens if I lose my password?", "Due to zero-knowledge encryption, we cannot reset your password. If you lose it, your encrypted data cannot be recovered. We recommend using a password manager."],
      ],
    },
  ];
</script>

<Doc title="Frequently asked questions" lede="Answers to common questions about ShadowMail.">
  {#each faqs as group}
    <section class="group">
      <h2>{group.category}</h2>
      {#each group.questions as [q, a]}
        <details>
          <summary>
            <span>{q}</span>
            <span class="chev"><Icon name="chevron" /></span>
          </summary>
          <p>{a}</p>
        </details>
      {/each}
    </section>
  {/each}

  <div class="more">
    <div>
      <h2>Still have questions?</h2>
      <p>Can't find what you're looking for? Our support team is here to help.</p>
    </div>
    <a class="btn btn-ghost" href="https://support.shadowmail.win" target="_blank" rel="noopener noreferrer">
      Contact support <Icon name="external" size={14} />
    </a>
  </div>
</Doc>

<style>
  .group + .group {
    margin-top: 40px;
  }

  .group h2 {
    font-size: 13px;
    font-weight: 500;
    color: var(--text-3);
    margin-bottom: 8px;
  }

  details {
    border-bottom: 1px solid var(--line);
  }

  .group h2 + details {
    border-top: 1px solid var(--line-strong);
  }

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 14px 0;
    font-weight: 500;
    cursor: pointer;
    list-style: none;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary:hover {
    color: #fff;
  }

  .chev {
    display: grid;
    color: var(--text-3);
    transition: transform 150ms ease;
  }

  details[open] .chev {
    transform: rotate(180deg);
  }

  details p {
    color: var(--text-2);
    padding: 0 32px 16px 0;
  }

  .more {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    margin-top: 48px;
    padding: 20px;
    background: var(--surface);
    border: 1px solid var(--line);
    border-radius: var(--radius);
  }

  .more h2 {
    font-weight: 600;
    font-size: 15px;
    margin: 0 0 2px;
  }

  .more p {
    color: var(--text-2);
    font-size: 14px;
  }

  @media (max-width: 560px) {
    .more {
      flex-direction: column;
      align-items: flex-start;
    }
  }
</style>
