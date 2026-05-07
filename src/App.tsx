import { useState } from "react";
import PrivacyPolicy from "./PrivacyPolicy";

const GEMINI_API_KEY = "AIzaSyCKzUpfnz1JEO0aBdYgZVZBNwcGLnAtqUo"; // Replace with your key

const platforms = ["Instagram", "YouTube", "TikTok", "Twitter/X"];
const tones = ["Funny 😂", "Inspirational 🔥", "Informative 📚", "Dramatic 🎭", "Casual 😎"];

export default function App() {
  if (window.location.pathname === "/privacy") {
    return <PrivacyPolicy />;
  }
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [tone, setTone] = useState("Casual 😎");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(null);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setResult(null);
    setError("");

    const prompt = `You are a viral social media expert. Generate content for a ${platform} post about: "${topic}".
Tone: ${tone}

Respond ONLY with a valid JSON object, no markdown, no explanation:
{
  "hooks": ["hook1", "hook2", "hook3"],
  "captions": ["caption1", "caption2", "caption3", "caption4", "caption5"],
  "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5", "#tag6", "#tag7", "#tag8", "#tag9", "#tag10"]
}`;

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );
      const data = await res.json();
      const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      const clean = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResult(parsed);
    } catch (e) {
      setError("Something went wrong. Check your API key or try again.");
    }
    setLoading(false);
  };

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div style={styles.root}>
      <div style={styles.bg} />
      <div style={styles.container}>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.badge}>✦ AI POWERED</div>
          <h1 style={styles.title}>CaptionCraft</h1>
          <p style={styles.subtitle}>Generate viral captions & hooks instantly</p>
        </div>

        {/* Input Card */}
        <div style={styles.card}>
          <label style={styles.label}>What's your content about?</label>
          <textarea
            style={styles.textarea}
            placeholder="e.g. My morning routine, anime fight scene, travel to Goa..."
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            rows={3}
          />

          <div style={styles.row}>
            <div style={styles.selectGroup}>
              <label style={styles.label}>Platform</label>
              <div style={styles.pills}>
                {platforms.map((p) => (
                  <button
                    key={p}
                    style={{ ...styles.pill, ...(platform === p ? styles.pillActive : {}) }}
                    onClick={() => setPlatform(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div style={styles.selectGroup}>
            <label style={styles.label}>Tone</label>
            <div style={styles.pills}>
              {tones.map((t) => (
                <button
                  key={t}
                  style={{ ...styles.pill, ...(tone === t ? styles.pillActive : {}) }}
                  onClick={() => setTone(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button
            style={{ ...styles.btn, ...(loading ? styles.btnLoading : {}) }}
            onClick={generate}
            disabled={loading || !topic.trim()}
          >
            {loading ? (
              <span style={styles.spinner}>⟳ Generating...</span>
            ) : (
              "✦ Generate Content"
            )}
          </button>

          {error && <p style={styles.error}>{error}</p>}
        </div>

        {/* Results */}
        {result && (
          <div style={styles.results}>

            {/* Hooks */}
            <div style={styles.section}>
              <div style={styles.sectionHeader}>
                <span style={styles.sectionIcon}>🪝</span>
                <h2 style={styles.sectionTitle}>Hooks</h2>
                <span style={styles.sectionNote}>Use as your opening line</span>
              </div>
              {result.hooks?.map((hook, i) => (
                <div key={i} style={styles.item}>
                  <p style={styles.itemText}>{hook}</p>
                  <button
                    style={{ ...styles.copyBtn, ...(copied === `hook-${i}` ? styles.copyBtnDone : {}) }}
                    onClick={() => copyText(hook, `hook-${i}`)}
                  >
                    {copied === `hook-${i}` ? "✓ Copied" : "Copy"}
                  </button>
                </div>
              ))}
            </div>

            {/* Captions */}
            <div style={styles.section}>
              <div style={styles.sectionHeader}>
                <span style={styles.sectionIcon}>✍️</span>
                <h2 style={styles.sectionTitle}>Captions</h2>
                <span style={styles.sectionNote}>Ready to post</span>
              </div>
              {result.captions?.map((cap, i) => (
                <div key={i} style={styles.item}>
                  <p style={styles.itemText}>{cap}</p>
                  <button
                    style={{ ...styles.copyBtn, ...(copied === `cap-${i}` ? styles.copyBtnDone : {}) }}
                    onClick={() => copyText(cap, `cap-${i}`)}
                  >
                    {copied === `cap-${i}` ? "✓ Copied" : "Copy"}
                  </button>
                </div>
              ))}
            </div>

            {/* Hashtags */}
            <div style={styles.section}>
              <div style={styles.sectionHeader}>
                <span style={styles.sectionIcon}>#</span>
                <h2 style={styles.sectionTitle}>Hashtags</h2>
                <span style={styles.sectionNote}>Boost your reach</span>
              </div>
              <div style={styles.hashtagBox}>
                <div style={styles.hashtagGrid}>
                  {result.hashtags?.map((tag, i) => (
                    <span key={i} style={styles.hashtag}>{tag}</span>
                  ))}
                </div>
                <button
                  style={{ ...styles.copyBtn, ...(copied === "hashtags" ? styles.copyBtnDone : {}), marginTop: 12 }}
                  onClick={() => copyText(result.hashtags?.join(" "), "hashtags")}
                >
                  {copied === "hashtags" ? "✓ Copied All" : "Copy All"}
                </button>
              </div>
            </div>

          </div>
        )}

        <p style={styles.footer}>Built with Gemini AI · Free to use · No signup needed</p>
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
    overflowX: "hidden" as const,
  },
  bg: {
    position: "fixed",
    top: 0, left: 0, right: 0, bottom: 0,
    background: "radial-gradient(ellipse at 20% 20%, rgba(255,100,50,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(100,50,255,0.08) 0%, transparent 60%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  container: {
    maxWidth: 680,
    margin: "0 auto",
    padding: "40px 20px 60px",
    position: "relative",
    zIndex: 1,
  },
  header: {
    textAlign: "center",
    marginBottom: 36,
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
    fontSize: 48,
    fontWeight: 800,
    margin: "0 0 10px",
    background: "linear-gradient(135deg, #ffffff 0%, #ff6432 60%, #a855f7 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: -1,
  },
  subtitle: {
    color: "#888",
    fontSize: 16,
    margin: 0,
  },
  card: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 20,
    padding: 28,
    marginBottom: 28,
  },
  label: {
    display: "block",
    fontSize: 13,
    fontWeight: 600,
    color: "#aaa",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  textarea: {
    width: "100%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12,
    padding: "14px 16px",
    color: "#fff",
    fontSize: 15,
    resize: "vertical",
    outline: "none",
    boxSizing: "border-box",
    marginBottom: 20,
    fontFamily: "inherit",
    lineHeight: 1.5,
  },
  row: {
    marginBottom: 20,
  },
  selectGroup: {
    marginBottom: 20,
  },
  pills: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  pill: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: "7px 16px",
    color: "#aaa",
    fontSize: 13,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  pillActive: {
    background: "rgba(255,100,50,0.15)",
    border: "1px solid rgba(255,100,50,0.5)",
    color: "#ff6432",
  },
  btn: {
    width: "100%",
    background: "linear-gradient(135deg, #ff6432, #a855f7)",
    border: "none",
    borderRadius: 12,
    padding: "16px",
    color: "#fff",
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: 0.5,
    transition: "opacity 0.2s",
  },
  btnLoading: {
    opacity: 0.7,
    cursor: "not-allowed",
  },
  spinner: {
    display: "inline-block",
    animation: "spin 1s linear infinite",
  },
  error: {
    color: "#ff4444",
    fontSize: 13,
    marginTop: 12,
    textAlign: "center",
  },
  results: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
  section: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 20,
    padding: 24,
  },
  sectionHeader: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },
  sectionIcon: {
    fontSize: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 700,
    margin: 0,
    flex: 1,
  },
  sectionNote: {
    fontSize: 12,
    color: "#666",
  },
  item: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: 12,
    padding: "14px 16px",
    marginBottom: 10,
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
  },
  itemText: {
    margin: 0,
    fontSize: 14,
    lineHeight: 1.6,
    color: "#e0e0e0",
    flex: 1,
  },
  copyBtn: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 8,
    padding: "6px 14px",
    color: "#aaa",
    fontSize: 12,
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all 0.2s",
    flexShrink: 0,
  },
  copyBtnDone: {
    background: "rgba(100,255,150,0.1)",
    border: "1px solid rgba(100,255,150,0.3)",
    color: "#64ff96",
  },
  hashtagBox: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: 12,
    padding: 16,
  },
  hashtagGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  hashtag: {
    background: "rgba(168,85,247,0.15)",
    border: "1px solid rgba(168,85,247,0.3)",
    color: "#a855f7",
    borderRadius: 20,
    padding: "5px 12px",
    fontSize: 13,
    fontWeight: 500,
  },
  footer: {
    textAlign: "center",
    color: "#444",
    fontSize: 12,
    marginTop: 40,
  },
};
