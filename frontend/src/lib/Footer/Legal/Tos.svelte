<script>
  import Doc from "../../Doc.svelte";

  const sections = [
    {
      heading: "1. Acceptance of Terms",
      body: [
        "By creating an account or using ShadowMail, you agree to be bound by these Terms of Service and our Privacy Policy. If you don't agree, please don't use our service.",
      ],
    },
    {
      heading: "2. Service Description",
      body: [
        "ShadowMail provides encrypted, anonymous email services. We offer:",
        {
          ul: [
            "End-to-end encrypted email communication",
            "Anonymous account creation",
            "Secure message storage",
            "Privacy-focused infrastructure",
          ],
        },
      ],
    },
    {
      heading: "3. Account Registration",
      body: [
        { h: "3.1 Eligibility" },
        "You must be at least 13 years old to use ShadowMail. By creating an account, you confirm that you meet this requirement.",
        { h: "3.2 Account Security" },
        "You are responsible for maintaining the security of your account and password. Due to our zero-knowledge architecture, we cannot recover your password if you lose it.",
        { h: "3.3 Account Information" },
        "While we don't require personal information, any information you provide must be accurate and current.",
      ],
    },
    {
      heading: "4. Acceptable Use",
      body: [
        "You agree NOT to use ShadowMail to:",
        {
          ul: [
            "Send spam, unsolicited emails, or phishing attempts",
            "Distribute malware, viruses, or harmful code",
            "Harass, threaten, or abuse others",
            "Violate any applicable laws or regulations",
            "Infringe on intellectual property rights",
            "Attempt to breach our security or infrastructure",
            "Engage in any illegal activities",
          ],
        },
        "We respect your privacy, but we will take action against accounts that violate these terms, including suspension or termination.",
      ],
    },
    {
      heading: "5. Service Availability",
      body: [
        "We strive to keep ShadowMail available 24/7, but we don't guarantee uninterrupted service. We may:",
        {
          ul: [
            "Perform scheduled maintenance",
            "Make emergency updates for security",
            "Temporarily suspend service for technical issues",
          ],
        },
        "We'll do our best to notify users in advance of planned downtime.",
      ],
    },
    {
      heading: "6. Paid Services",
      body: [
        { h: "6.1 Subscription Plans" },
        "Paid plans are billed monthly or annually in advance. You can upgrade, downgrade, or cancel at any time.",
      ],
    },
    {
      heading: "7. Data and Content",
      body: [
        { h: "7.1 Your Content" },
        "You own all content you create and store in your ShadowMail account. We have no access to your encrypted emails.",
        { h: "7.2 Data Backup" },
        "While we maintain backups for disaster recovery, you're responsible for keeping your own backups of important data.",
        { h: "7.3 Data Deletion" },
        "When you delete your account, your data is permanently deleted within 30 days. This cannot be undone.",
      ],
    },
    {
      heading: "8. Intellectual Property",
      body: [
        "ShadowMail and its original content, features, and functionality are owned by ShadowMail AG and protected by copyright, trademark, and other laws. Our open-source code is licensed under the GPL v3 license.",
      ],
    },
    {
      heading: "9. Termination",
      body: [
        "We reserve the right to suspend or terminate accounts that violate these Terms of Service. You may terminate your account at any time through your account settings.",
      ],
    },
    {
      heading: "10. Limitation of Liability",
      body: [
        "ShadowMail is provided \"as is\" without warranties of any kind. We are not liable for:",
        {
          ul: [
            "Lost data due to user error or forgotten passwords",
            "Indirect, incidental, or consequential damages",
            "Service interruptions or technical failures",
            "Actions of third parties",
          ],
        },
        "Our total liability is limited to the amount you paid us in the past 12 months.",
      ],
    },
    {
      heading: "11. Indemnification",
      body: [
        "You agree to indemnify and hold harmless ShadowMail from any claims, damages, or expenses arising from your use of the service or violation of these terms.",
      ],
    },
    {
      heading: "13. Changes to Terms",
      body: [
        "We may update these Terms from time to time. We'll notify users of material changes via email or in-app notification. Continued use of the service after changes constitutes acceptance.",
      ],
    },
    {
      heading: "14. Contact",
      body: ["Questions about these Terms? Contact us at:", { note: "Email: legal@shadowmail.com" }],
    },
  ];
</script>

<Doc
  title="Terms of service"
  lede="Welcome to ShadowMail. By using our service, you agree to these Terms of Service. Please read them carefully."
  updated="October 5, 2024"
  {sections}
/>
