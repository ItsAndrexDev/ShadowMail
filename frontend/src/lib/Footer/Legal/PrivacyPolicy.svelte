<script>
  import Doc from "../../Doc.svelte";

  const sections = [
    {
      heading: "1. Introduction",
      body: [
        "At ShadowMail, privacy isn't just a feature—it's our core principle. This Privacy Policy explains how we handle your data (spoiler: we don't collect much, and we can't read your emails).",
      ],
    },
    {
      heading: "2. Data We Collect",
      body: [
        { h: "2.1 Account Information" },
        "When you create an account, we collect:",
        {
          ul: [
            "Username (pseudonymous, no real names required)",
            "Password (encrypted, we never see it in plaintext)",
            "Email address (only if you choose to provide one for account recovery)",
          ],
        },
        { h: "2.2 Payment Information" },
        "For paid accounts, we collect payment information through our payment processors. We support cryptocurrency payments for maximum privacy.",
        { h: "2.3 What We DON'T Collect" },
        {
          ul: [
            "IP addresses (we don't log them)",
            "Browsing data or analytics",
            "Device fingerprints",
            "Location data",
            "Any content of your emails (we can't—they're encrypted)",
          ],
        },
      ],
    },
    {
      heading: "3. How We Use Your Data",
      body: [
        "The minimal data we collect is used solely to:",
        {
          ul: [
            "Provide and maintain your email service",
            "Process payments for paid accounts",
            "Respond to support requests",
            "Prevent abuse and maintain service security",
          ],
        },
        "We never sell, rent, or share your data with third parties for marketing purposes.",
      ],
    },
    {
      heading: "4. Zero-Knowledge Architecture",
      body: [
        "Your emails are encrypted with your personal encryption keys before they leave your device. We cannot decrypt your emails even if we wanted to. This means:",
        {
          ul: [
            "We cannot read your emails",
            "We cannot provide your emails to third parties",
            "If you lose your password, we cannot recover your encrypted data",
          ],
        },
      ],
    },
    {
      heading: "5. Data Storage and Security",
      body: [
        "Your encrypted data is stored on servers located in Switzerland, which has some of the strongest privacy laws in the world. We use industry-standard security measures including:",
        {
          ul: [
            "AES-256 encryption for data at rest",
            "TLS 1.3 for data in transit",
            "Regular security audits and penetration testing",
            "Multi-factor authentication options",
          ],
        },
      ],
    },
    {
      heading: "6. Data Retention",
      body: [
        "We retain your data only as long as your account is active. When you delete your account, all your encrypted data is permanently deleted from our servers within 30 days.",
      ],
    },
    {
      heading: "7. Third-Party Services",
      body: [
        "We use minimal third-party services, all carefully selected for their privacy practices:",
        {
          ul: [
            "Payment processors (Stripe, PayPal, cryptocurrency networks)",
            "Infrastructure providers (servers located in Switzerland)",
          ],
        },
        "We do not use analytics services, advertising networks, or any tracking technologies.",
      ],
    },
    {
      heading: "8. Your Rights",
      body: [
        "You have the right to:",
        {
          ul: [
            "Access your account data",
            "Export your encrypted emails",
            "Delete your account and all associated data",
            "Opt out of any optional communications",
          ],
        },
      ],
    },
    {
      heading: "9. Legal Requests",
      body: [
        "Due to our zero-knowledge architecture and Swiss jurisdiction, we have very limited data to provide even if legally compelled. We cannot provide:",
        {
          ul: [
            "The content of your emails (we can't decrypt them)",
            "IP addresses (we don't log them)",
            "Browsing history (we don't track it)",
          ],
        },
        "We can only provide the minimal account information we have: username and account creation date.",
      ],
    },
    {
      heading: "10. Children's Privacy",
      body: [
        "Our service is not directed to children under 13. We do not knowingly collect data from children.",
      ],
    },
    {
      heading: "11. Changes to This Policy",
      body: [
        "We may update this policy from time to time. We will notify users of significant changes via email or in-app notification.",
      ],
    },
    {
      heading: "12. Contact Us",
      body: [
        "If you have questions about this Privacy Policy, please contact us at:",
        { note: "Email: privacy@shadowmail.com · ShadowMail AG, Bahnhofstrasse 123, 8001 Zurich, Switzerland" },
      ],
    },
  ];
</script>

<Doc title="Privacy policy" updated="October 5, 2024" {sections} />
