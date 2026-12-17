<script>
  import Doc from "../../Doc.svelte";

  const sections = [
    {
      heading: "Our Mission",
      body: [
        "In a world where every online service demands your email address, your inbox becomes a target for spam, tracking, and data mining. We believe everyone deserves the right to browse and sign up for services without sacrificing their privacy or cluttering their primary inbox.",
        "ShadowMail was created to give you control. Use temporary addresses for newsletter trials, one-time signups, testing services, or any situation where you don't want to share your real email. Keep your primary inbox clean and your identity private.",
      ],
    },
    {
      heading: "How It Works",
      body: [
        "Using ShadowMail is incredibly simple:",
        {
          ul: [
            "Sign in to ShadowMail and generate a temporary email address instantly",
            "Create up to 12 addresses for different purposes",
            "Use these addresses anywhere you need an email",
            "Receive and read emails in real-time through our interface",
            "Delete addresses anytime with one click",
            "No passwords, or personal information required",
          ],
        },
      ],
    },
    {
      heading: "Why Choose ShadowMail?",
      body: [
        {
          dl: [
            ["Completely Free", "All features are free forever. No premium tiers, no hidden costs, no credit card required. We believe privacy should be accessible to everyone."],
            ["No Registration Required", "Start using temporary addresses immediately. No signup forms, no email verification, no personal information needed."],
            ["Multiple Addresses", "Create up to 12 temporary addresses simultaneously. Perfect for organizing different services or testing multiple accounts."],
            ["True Privacy", "We don't log IP addresses, use tracking cookies, or collect any personal data. Your emails are encrypted and easily deleted with one click."],
          ],
        },
      ],
    },
    {
      heading: "Use Cases",
      body: [
        "ShadowMail is perfect for:",
        {
          ul: [
            "Signing up for newsletters and free trials",
            "Testing web applications and services",
            "Avoiding spam on forums and comment sections",
            "Protecting your primary email from data breaches",
            "Quick registrations on websites you'll never visit again",
            "Separating different online identities",
            "Development and QA testing",
          ],
        },
      ],
    },
    {
      heading: "Our Principles",
      body: [
        {
          dl: [
            ["Privacy First", "Your data is yours. We don't collect it, sell it, or analyze it."],
            ["No Surveillance", "We oppose mass surveillance and don't cooperate with data mining."],
            ["Open & Transparent", "Our source code is open for anyone to review and audit."],
            ["Free Forever", "Essential privacy tools should be accessible to everyone."],
            ["User Control", "You decide what to keep and what to delete. We're just the tool."],
          ],
        },
      ],
    },
    {
      heading: "Technology",
      body: [
        "ShadowMail is built with modern, secure technologies:",
        {
          ul: [
            "End-to-end TLS encryption for all connections",
            "Encrypted storage for received emails",
            "Automatic email expiration after 10 days",
            "Zero-knowledge architecture - we can't read your emails",
            "Servers located in privacy-respecting jurisdictions",
          ],
        },
      ],
    },
    {
      heading: "Community & Support",
      body: [
        "ShadowMail is maintained by Andrex, a young highschool student. We welcome:",
        {
          ul: [
            "Bug reports and feature suggestions",
            "Security audits and responsible disclosure",
            "Translations and internationalization",
            "Documentation improvements",
          ],
        },
        "Join us on GitHub or reach out through our contact page.",
      ],
    },
    {
      heading: "Disclaimer",
      body: [
        "ShadowMail is designed for legitimate privacy protection. We do not condone illegal activities. While we provide temporary email services, we comply with valid legal requests and will take action against abuse. Please use our service responsibly and in accordance with our Terms of Service.",
      ],
    },
  ];
</script>

<Doc
  title="About ShadowMail"
  lede="ShadowMail provides free, temporary email addresses to protect your privacy online. Create up to 12 disposable addresses instantly, use them as long as you need, and delete them when you're done."
  {sections}
/>
