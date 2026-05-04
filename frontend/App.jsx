import { useState, useEffect } from "react";

// ── CONFIG — change this to your deployed backend URL ──────────────
const API_BASE = "http://localhost:8000";
// If running locally: const API_BASE = "http://localhost:8000";
// ───────────────────────────────────────────────────────────────────

const CATEGORY_CONFIG = {
  Breaking:      { color: "#ff3b3b", bg: "#fff0f0", emoji: "🚨" },
  Politics:      { color: "#3b82f6", bg: "#eff6ff", emoji: "🏛️" },
  Economy:       { color: "#10b981", bg: "#f0fdf4", emoji: "📈" },
  World:         { color: "#8b5cf6", bg: "#f5f3ff", emoji: "🌍" },
  Tech:          { color: "#06b6d4", bg: "#ecfeff", emoji: "💻" },
  Health:        { color: "#f59e0b", bg: "#fffbeb", emoji: "🏥" },
  Crime:         { color: "#ef4444", bg: "#fef2f2", emoji: "⚖️" },
  Climate:       { color: "#22c55e", bg: "#f0fdf4", emoji: "🌿" },
  Sports:        { color: "#f97316", bg: "#fff7ed", emoji: "🏆" },
  Entertainment: { color: "#ec4899", bg: "#fdf4ff", emoji: "🎬" },
};

function ScoreBar({ score }) {
  const color = score >= 7.5 ? "#22c55e" : score >= 5 ? "#f59e0b" : "#ef4444";
  const pct = (score / 10) * 100;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{
        flex: 1, height: 6, background: "#f0f0f0", borderRadius: 99, overflow: "hidden"
      }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 99,
          transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)" }} />
      </div>
      <span style={{ fontSize: 13, fontWeight: 800, color, minWidth: 28, textAlign: "right" }}>
        {score}
      </span>
    </div>
  );
}

function StatPill({ label, value, color }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 20, fontWeight: 900, color: color || "#0a0a0a", letterSpacing: -1 }}>{value}</div>
      <div style={{ fontSize: 10, color: "#aaa", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
    </div>
  );
}

function StoryCard({ story, rank, isTop }) {
  const cat = CATEGORY_CONFIG[story.category] || { color: "#6b7280", bg: "#f9fafb", emoji: "📰" };

  return (
    <div style={{
      background: "#fff",
      border: isTop ? `2px solid ${cat.color}` : "1px solid #f0f0f0",
      borderRadius: 14,
      padding: "20px 22px",
      cursor: "pointer",
      transition: "all 0.2s ease",
      position: "relative",
      overflow: "hidden",
    }}
      onClick={() => window.open(story.link, "_blank")}
      onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
    >
      {isTop && (
        <div style={{
          position: "absolute", top: 0, right: 0,
          background: cat.color, color: "#fff",
          fontSize: 10, fontWeight: 800, padding: "3px 10px",
          borderRadius: "0 12px 0 10px", letterSpacing: 0.5,
        }}>TOP PICK</div>
      )}

      {/* Rank + Category + Source */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <span style={{
          fontSize: 24, fontWeight: 900, color: "#e0e0e0",
          fontFamily: "Georgia, serif", minWidth: 32, lineHeight: 1,
        }}>{rank}</span>
        <span style={{
          background: cat.bg, color: cat.color,
          padding: "3px 10px", borderRadius: 20,
          fontSize: 11, fontWeight: 700, letterSpacing: 0.3,
        }}>{cat.emoji} {story.category}</span>
        <span style={{ marginLeft: "auto", fontSize: 11, color: "#bbb", fontWeight: 500 }}>
          📡 {story.source}
        </span>
      </div>

      {/* Title */}
      <div style={{
        fontSize: 15, fontWeight: 700, color: "#0a0a0a",
        lineHeight: 1.45, marginBottom: 8,
        fontFamily: "Georgia, 'Times New Roman', serif",
      }}>{story.title}</div>

      {/* Triage note */}
      <div style={{
        fontSize: 12.5, color: "#666", lineHeight: 1.55, marginBottom: 14,
        padding: "8px 12px", background: "#fafafa", borderRadius: 8,
        borderLeft: `3px solid ${cat.color}`,
      }}>
        {story.triage_note}
      </div>

      {/* Score bar */}
      <ScoreBar score={story.final_score} />

      {/* Score breakdown */}
      <div style={{
        display: "flex", gap: 12, marginTop: 10,
        fontSize: 11, color: "#aaa", flexWrap: "wrap",
      }}>
        {[
          ["🔥", "Urgency",   story.urgency],
          ["👥", "Relevance", story.relevance],
          ["📣", "Virality",  story.virality],
          ["✨", "Novelty",   story.novelty],
        ].map(([icon, label, val]) => (
          <span key={label}>
            {icon} <strong style={{ color: "#555" }}>{val}</strong> {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
      <button
        onClick={() => onSelect("All")}
        style={{
          padding: "6px 14px", borderRadius: 20, border: "none",
          background: active === "All" ? "#0a0a0a" : "#f0f0f0",
          color: active === "All" ? "#fff" : "#555",
          fontSize: 12, fontWeight: 600, cursor: "pointer",
        }}>All</button>
      {categories.map(cat => {
        const cfg = CATEGORY_CONFIG[cat] || {};
        return (
          <button key={cat} onClick={() => onSelect(cat)} style={{
            padding: "6px 14px", borderRadius: 20, border: "none",
            background: active === cat ? cfg.color : "#f0f0f0",
            color: active === cat ? "#fff" : "#555",
            fontSize: 12, fontWeight: 600, cursor: "pointer",
          }}>
            {cfg.emoji} {cat}
          </button>
        );
      })}
    </div>
  );
}

export default function App() {
  const [data, setData]         = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [filter, setFilter]     = useState("All");
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  async function fetchData() {
    try {
      const res = await fetch(`${API_BASE}/stories`);
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const json = await res.json();
      setData(json);
      setLastUpdated(new Date());
      setError(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function triggerRefresh() {
    setRefreshing(true);
    try {
      await fetch(`${API_BASE}/refresh`, { method: "POST" });
      // Wait 35s for fetcher to complete, then reload
      setTimeout(() => { fetchData(); setRefreshing(false); }, 35000);
    } catch {
      setRefreshing(false);
    }
  }

  useEffect(() => {
    fetchData();
    // Auto-refresh every 60 minutes
    const interval = setInterval(fetchData, 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const allStories  = data?.all_stories  || [];
  const topStories  = data?.top_stories  || [];
  const categories  = [...new Set(allStories.map(s => s.category))].filter(Boolean);
  const filtered    = filter === "All" ? allStories : allStories.filter(s => s.category === filter);

  const formattedTime = data?.generated_at
    ? new Date(data.generated_at).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
    : null;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f8f8f6",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    }}>
      {/* Header */}
      <div style={{
        background: "#0a0a0a",
        padding: "20px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 100,
        boxShadow: "0 2px 20px rgba(0,0,0,0.3)",
      }}>
        <div>
          <div style={{ color: "#fff", fontSize: 18, fontWeight: 800, letterSpacing: -0.5 }}>
            📡 NewsRoom Triage Bot
          </div>
          <div style={{ color: "#666", fontSize: 11, marginTop: 2 }}>
            {formattedTime ? `Last scored: ${formattedTime}` : "Loading..."}
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {lastUpdated && (
            <span style={{ color: "#555", fontSize: 11 }}>
              {Math.floor((new Date() - lastUpdated) / 60000)}m ago
            </span>
          )}
          <button onClick={triggerRefresh} disabled={refreshing} style={{
            background: refreshing ? "#333" : "#ff6b35",
            color: "#fff", border: "none",
            padding: "8px 16px", borderRadius: 8,
            fontSize: 12, fontWeight: 700, cursor: refreshing ? "wait" : "pointer",
          }}>
            {refreshing ? "⏳ Refreshing..." : "🔄 Refresh Now"}
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "28px 20px" }}>

        {/* Stats row */}
        {data && !loading && (
          <div style={{
            display: "flex", gap: 16, marginBottom: 28,
            background: "#fff", borderRadius: 14, padding: "18px 24px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            justifyContent: "space-around",
          }}>
            <StatPill label="Stories Scored" value={data.total_scored} />
            <div style={{ width: 1, background: "#f0f0f0" }} />
            <StatPill label="Top Score" value={topStories[0]?.final_score || "—"} color="#22c55e" />
            <div style={{ width: 1, background: "#f0f0f0" }} />
            <StatPill label="Categories" value={categories.length} />
            <div style={{ width: 1, background: "#f0f0f0" }} />
            <StatPill label="Sources" value={[...new Set(allStories.map(s => s.source))].length} />
          </div>
        )}

        {loading && (
          <div style={{ textAlign: "center", padding: 80, color: "#aaa" }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>📡</div>
            <div style={{ fontSize: 16, fontWeight: 600 }}>Scanning feeds...</div>
          </div>
        )}

        {error && (
          <div style={{
            background: "#fef2f2", border: "1px solid #fecaca",
            borderRadius: 12, padding: 20, color: "#dc2626",
            fontSize: 14, marginBottom: 20,
          }}>
            ⚠️ Could not connect to API: {error}
            <br /><small>Make sure your backend is running at {API_BASE}</small>
          </div>
        )}

        {/* Top 5 section */}
        {!loading && topStories.length > 0 && filter === "All" && (
          <>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#ff6b35", textTransform: "uppercase",
                letterSpacing: 1, marginBottom: 14 }}>⚡ Top 5 This Hour</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {topStories.map((story, i) => (
                  <StoryCard key={story.link} story={story} rank={i + 1} isTop={i === 0} />
                ))}
              </div>
            </div>
            <div style={{ height: 1, background: "#e8e8e8", margin: "28px 0" }} />
          </>
        )}

        {/* All stories with filter */}
        {!loading && allStories.length > 0 && (
          <>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#888", textTransform: "uppercase",
              letterSpacing: 1, marginBottom: 14 }}>
              {filter === "All" ? "All Stories" : `${filter} Stories`}
              <span style={{ color: "#ddd", marginLeft: 8, fontWeight: 400 }}>({filtered.length})</span>
            </div>
            <CategoryFilter categories={categories} active={filter} onSelect={setFilter} />
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {filtered.map((story, i) => (
                <StoryCard key={story.link} story={story} rank={i + 1} isTop={false} />
              ))}
            </div>
          </>
        )}

        {/* Footer */}
        <div style={{ marginTop: 40, textAlign: "center", color: "#ccc", fontSize: 11 }}>
          Built by Sameeruddin Shaik · Powered by Claude AI · Open source
        </div>
      </div>
    </div>
  );
}
