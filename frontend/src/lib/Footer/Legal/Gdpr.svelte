<script>
  import Doc from "../../Doc.svelte";

  const sections = [
    {
      heading: "1. Your GDPR Rights",
      body: [
        "Under GDPR, you have the following rights regarding your personal data:",
        {
          dl: [
            ["Right to Access", "You can request a copy of all personal data we hold about you. Access your account data anytime through your account settings."],
            ["Right to Rectification", "You can correct any inaccurate personal data. Update your account information at any time."],
            ["Right to Erasure", "You can delete your account and all associated data at any time. Data is permanently erased within 30 days."],
            ["Right to Restriction", "You can restrict processing of your data. Contact us to limit how we use your information."],
            ["Right to Portability", "Export your data in a standard format anytime. Download all your emails and account information."],
            ["Right to Object", "You can object to certain types of processing. We only process data necessary for service operation."],
          ],
        },
      ],
    },
    {
      heading: "2. Data We Process",
      body: [
        "We process minimal personal data:",
        {
          dl: [
            ["Email", "Sadly you must provide your email"],
            ["Password", "Encrypted, we cannot access it"],
            ["Encrypted emails", "We cannot decrypt or access content"],
          ],
        },
      ],
    },
    {
      heading: "3. Legal Basis for Processing",
      body: [
        "We process your data based on:",
        {
          dl: [
            ["Contract Performance", "To provide the email service you requested"],
            ["Legitimate Interests", "To maintain security and prevent abuse"],
            ["Consent", "For optional features like recovery email"],
          ],
        },
      ],
    },
    {
      heading: "4. Data Protection by Design",
      body: [
        "ShadowMail is built with privacy as the foundation:",
        {
          ul: [
            "Zero-knowledge encryption means we cannot access your emails",
            "No tracking or profiling of users",
            "Data minimization - we only collect what's absolutely necessary",
            "Encryption at rest and in transit",
            "Swiss jurisdiction with strong privacy laws",
          ],
        },
        "All transfers comply with GDPR requirements for international data transfers.",
      ],
    },
    {
      heading: "6. Data Retention",
      body: [
        "We retain your data as follows:",
        {
          dl: [
            ["Active accounts", "Data retained while account is active"],
            ["Backups", "Deleted data removed from backups within 30 days"],
          ],
        },
      ],
    },
    {
      heading: "7. Security Measures",
      body: [
        "We implement technical and organizational measures to protect your data:",
        {
          ul: [
            "End-to-end encryption (AES-256)",
            "Regular security audits and penetration testing",
            "Access controls and authentication",
            "Encrypted backups",
            "24/7 security monitoring",
            "Incident response procedures",
          ],
        },
      ],
    },
    {
      heading: "8. Data Breach Notification",
      body: [
        "In the unlikely event of a data breach that poses a risk to your rights:",
        {
          ul: [
            "We will notify affected users within 72 hours",
            "We will notify relevant data protection authorities",
            "We will provide details about the breach and our response",
          ],
        },
        { note: "Note: Due to encryption, most breaches would not compromise your email content." },
      ],
    },
    {
      heading: "9. Children's Privacy",
      body: [
        "We do not knowingly process data of children under 13. Users must be at least 13 years old. For users aged 13-16, we require parental consent in jurisdictions where required by law.",
      ],
    },
    {
      heading: "10. Exercising Your Rights",
      body: [
        "To exercise any of your GDPR rights:",
        {
          ul: [
            "Use your account settings for most actions",
            "Contact our Data Protection Officer: gdpr@shadowmail.com",
            "We will respond within 30 days",
            "All rights requests are free of charge",
          ],
        },
      ],
    },
    {
      heading: "11. Supervisory Authority",
      body: [
        "If you're not satisfied with how we handle your data, you have the right to lodge a complaint with a supervisory authority.",
      ],
    },
    {
      heading: "12. Contact Our DPO",
      body: [
        "For any GDPR-related questions, contact our Data Protection Officer:",
        { note: "Email: gdpr@shadowmail.com" },
      ],
    },
  ];
</script>

<Doc
  title="GDPR compliance"
  lede="ShadowMail is fully compliant with the EU General Data Protection Regulation (GDPR). Our zero-knowledge architecture goes beyond GDPR requirements to protect your privacy."
  {sections}
/>
