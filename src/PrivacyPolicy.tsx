export default function PrivacyPolicy() {
  const sections = [
    {
      icon: "📋",
      title: "Information We Collect",
      content: `CaptionCraft does not collect, store, or retain any personal information from its users. When you enter a topic to generate captions, that text is sent directly to Google's Gemini API to generate content and is not stored on our servers in any way.`
    },
    {
      icon: "🤖",
      title: "How We Use Your Input",
      content: `The text you enter into CaptionCraft is used solely to generate captions, hooks, and hashtags via Google Gemini AI. We do not log, save, share, or sell your input data. Each request is processed in real time and discarded immediately after a response is returned.`
    },
    {
      icon: "🍪",
      title: "Cookies & Tracking",
      content: `CaptionCraft may use standard browser cookies and third-party services such as Google AdSense for displaying advertisements. These services may collect anonymous usage data such as your browser type, device type, and pages visited. This data is used only for serving relevant ads and improving user experience.`
    },
    {
      icon: "📢",
      title: "Google AdSense & Advertising",
      content: `We use Google AdSense to display advertisements on this website. Google uses cookies to serve ads based on your prior visits to this or other websites. You may opt out of personalized advertising by visiting Google's Ads Settings. For more information, visit policies.google.com/technologies/ads.`
    },
    {
      icon: "🔗",
      title: "Third-Party Services",
      content: `CaptionCraft uses Google Gemini API to power AI-generated content. By using this service, your input text is subject to Google's Privacy Policy available at policies.google.com/privacy. We are not responsible for the privacy practices of third-party services.`
    },
    {
      icon: "👶",
      title: "Children's Privacy",
      content: `CaptionCraft is not directed at children under the age of 13. We do not knowingly collect any personal information from children. If you believe a child has provided us with personal information, please contact us immediately.`
    },
    {
      icon: "🔄",
      title: "Changes to This Policy",
      content: `We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated date. We encourage you to review this page periodically. Continued use of CaptionCraft after changes constitutes acceptance of the updated policy.`
    },
    {
      icon: "✉️",
      title: "Contact Us",
      content: `If you have any questions or concerns about this Privacy Policy or how CaptionCraft handles your data, please contact us at: support@captioncraft.app`
    },
  ];

  return (
    <div style={styles.root}>
      <div style={styles.bg} />
      <div style={styles.container}>

        {/* Header */}
        <div style={styles.header}>
          <a href="/" style={styles.backBtn}>← Back to CaptionCraft</a>
          <div style={styles.badge}>✦ LEGAL</div>
          <h1 style={styles.title}>Privacy Policy</h1>
          <p style={styles.subtitle}>Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>
          <div style={styles.intro}>
            At <strong style={{ color: "#ff6432" }}>CaptionCraft</strong>, we respect your privacy. This policy explains how we handle your data when you use our AI-powered caption generation service. The short version: <strong>we don't collect or store your personal data.</strong>
          </div>
        </div>

        {/* Sections */}
        <div style={styles.sections}>
          {sections.map((section, i) => (
            <div key={i} style={styles.card}>
              <div style={styles.cardHeader}>
                <span style={styles.icon}>{section.icon}</span>
                <h2 style={styles.cardTitle}>{section.title}</h2>
              </div>
              <p style={styles.cardContent}>{section.content}</p>
            </div>
          ))}
        </div>

        <div style={styles.footer}>
          <p style={styles.footerText}>© {new Date().getFullYear()} CaptionCraft · All rights reserved</p>
          <a href="/" style={styles.footerLink}>← Return to App</a>
        </div>
      </div>
    </div>
  );
}

const styles = {
  root: {
    minHeight: "100vh",
    background: "#0a0a0f",
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    color: "#f0f0f0",
    position: "relative",
  },
  bg: {
    position: "fixed",
    top: 0, left: 0, right: 0, bottom: 0,
    background: "radial-gradient(ellipse at 20% 20%, rgba(255,100,50,0.06) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(100,50,255,0.06) 0%, transparent 60%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  container: {
    maxWidth: 720,
    margin: "0 auto",
    padding: "40px 20px 80px",
    position: "relative",
    zIndex: 1,
  },
  header: {
    marginBottom: 40,
  },
  backBtn: {
    display: "inline-block",
    color: "#666",
    fontSize: 13,
    textDecoration: "none",
    marginBottom: 24,
    transition: "color 0.2s",
  },
  badge: {
    display: "inline-block",
    background: "rgba(255,100,50,0.15)",
    border: "1px solid rgba(255,100,50,0.3)",
    color: "#ff6432",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 3,
    padding: "5px 14px",
    borderRadius: 20,
    marginBottom: 16,
  },
  title: {
    fontSize: 42,
    fontWeight: 800,
    margin: "0 0 10px",
    background: "linear-gradient(135deg, #ffffff 0%, #ff6432 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: -1,
  },
  subtitle: {
    color: "#555",
    fontSize: 13,
    margin: "0 0 24px",
  },
  intro: {
    background: "rgba(255,100,50,0.08)",
    border: "1px solid rgba(255,100,50,0.2)",
    borderRadius: 14,
    padding: "18px 22px",
    fontSize: 15,
    lineHeight: 1.7,
    color: "#ccc",
  },
  sections: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  card: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 16,
    padding: "22px 24px",
    transition: "border-color 0.2s",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  icon: {
    fontSize: 22,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: 700,
    margin: 0,
    color: "#fff",
  },
  cardContent: {
    fontSize: 14,
    lineHeight: 1.8,
    color: "#999",
    margin: 0,
  },
  footer: {
    marginTop: 60,
    textAlign: "center",
    borderTop: "1px solid rgba(255,255,255,0.06)",
    paddingTop: 30,
  },
  footerText: {
    color: "#444",
    fontSize: 13,
    margin: "0 0 12px",
  },
  footerLink: {
    color: "#ff6432",
    fontSize: 13,
    textDecoration: "none",
  },
};
