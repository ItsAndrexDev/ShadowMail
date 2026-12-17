<script>
  import Doc from "../../Doc.svelte";

  const sections = [
    {
      heading: "1. Zero-Knowledge Architecture",
      body: [
        "We don't know who you are, and we like it that way. ShadowMail operates on a zero-knowledge principle:",
        {
          ul: [
            "No personal information required to create temporary addresses",
            "No tracking cookies or analytics",
            "No IP address logging",
            "No user profiling or behavioral analysis",
          ],
        },
      ],
    },
    {
      heading: "2. Temporary Address System",
      body: [
        "Create up to 12 temporary email addresses at any time. Each address is:",
        {
          ul: [
            "Instantly generated without registration",
            "Active for your session or until you delete it",
            "Deletable at any time with one click",
            "Completely isolated from your other addresses",
          ],
        },
      ],
    },
    {
      heading: "3. Data Protection",
      body: [
        { h: "3.1 Email Storage" },
        "Your emails are stored temporarily and securely:",
        {
          ul: [
            "Messages are encrypted at rest",
            "Automatic deletion after 7 days",
            "Immediate deletion when you remove an address",
            "No email content analysis or scanning",
          ],
        },
        { h: "3.2 Infrastructure Security" },
        "Our infrastructure is designed for maximum security:",
        {
          ul: [
            "End-to-end TLS encryption for all connections",
            "Secure servers in privacy-respecting jurisdictions",
            "Regular security audits and updates",
            "DDoS protection and rate limiting",
          ],
        },
      ],
    },
    {
      heading: "4. What We Don't Do",
      body: [
        "We believe privacy means restraint. Here's what we never do:",
        {
          ul: [
            "Sell or share your data with third parties",
            "Use your emails for advertising or profiling",
            "Require phone numbers or personal identification",
            "Track your browsing or email reading habits",
            "Cooperate with mass surveillance programs",
          ],
        },
      ],
    },
    {
      heading: "5. Open Source Commitment",
      body: [
        "Transparency builds trust. Our codebase is:",
        {
          ul: [
            "Fully open source under GPL v3 license",
            "Publicly auditable on GitHub",
            "Community-reviewed and tested",
            "Reproducible and self-hostable",
          ],
        },
      ],
    },
    {
      heading: "6. Best Practices",
      body: [
        "To maximize your security when using ShadowMail:",
        {
          ul: [
            "Use different addresses for different services",
            "Delete addresses immediately after use",
            "Don't use temporary emails for sensitive accounts",
            "Access ShadowMail over HTTPS only",
            "Clear your browser cache after important sessions",
          ],
        },
      ],
    },
    {
      heading: "7. Reporting Security Issues",
      body: [
        "Found a security vulnerability? We take security seriously and appreciate responsible disclosure.",
        { note: "Contact us at: security@shadowmail.com" },
      ],
    },
  ];
</script>

<Doc
  title="Security and privacy"
  lede="ShadowMail is built with security at its core. We provide temporary, disposable email addresses that protect your privacy without compromising functionality. All addresses are completely free to use."
  {sections}
/>
