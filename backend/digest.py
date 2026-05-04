"""
NewsRoom Triage Bot — Email Digest Sender
------------------------------------------
Reads scored_stories.json and sends a beautiful
HTML email digest via Resend API.

Run manually:  python digest.py
Or call from n8n after each fetch cycle.
"""

import json, os, requests
from datetime import datetime, timezone

RESEND_API_KEY  = os.environ.get("RESEND_API_KEY", "YOUR_RESEND_KEY")
FROM_EMAIL      = "triage@yourdomain.com"       # must be verified in Resend
TO_EMAILS       = ["you@youremail.com"]          # recipient list
DATA_FILE       = os.path.join(os.path.dirname(__file__), "scored_stories.json")

CATEGORY_COLORS = {
    "Breaking":      "#ff3b3b",
    "Politics":      "#3b82f6",
    "Economy":       "#10b981",
    "World":         "#8b5cf6",
    "Tech":          "#06b6d4",
    "Health":        "#f59e0b",
    "Crime":         "#ef4444",
    "Climate":       "#22c55e",
    "Sports":        "#f97316",
    "Entertainment": "#ec4899",
}


def score_bar(score: float) -> str:
    """Return colored score badge HTML."""
    color = "#22c55e" if score >= 7.5 else "#f59e0b" if score >= 5 else "#ef4444"
    return f'<span style="background:{color};color:#fff;padding:2px 8px;border-radius:12px;font-size:12px;font-weight:700">{score}</span>'


def build_html(stories: list[dict], generated_at: str) -> str:
    generated_fmt = datetime.fromisoformat(generated_at.replace("Z", "+00:00")).strftime("%B %d, %Y · %I:%M %p UTC")

    story_rows = ""
    for i, s in enumerate(stories, 1):
        cat   = s.get("category", "News")
        color = CATEGORY_COLORS.get(cat, "#6b7280")
        story_rows += f"""
        <tr>
          <td style="padding:20px 24px;border-bottom:1px solid #1e1e1e;">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
              <span style="font-size:22px;font-weight:800;color:#333;min-width:28px">{i}</span>
              <span style="background:{color};color:#fff;padding:2px 10px;border-radius:20px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px">{cat}</span>
              {score_bar(s.get('final_score', 0))}
              <span style="color:#999;font-size:12px;margin-left:auto">{s.get('source','')}</span>
            </div>
            <a href="{s.get('link','#')}" style="color:#0f0f0f;text-decoration:none;font-size:17px;font-weight:700;line-height:1.4;display:block;margin-bottom:8px">{s.get('title','')}</a>
            <p style="color:#666;font-size:13px;margin:0 0 8px 0;line-height:1.5">{s.get('triage_note','')}</p>
            <div style="font-size:12px;color:#aaa;">
              🔥 Urgency {s.get('urgency',0)} &nbsp;|&nbsp;
              👥 Relevance {s.get('relevance',0)} &nbsp;|&nbsp;
              📣 Virality {s.get('virality',0)} &nbsp;|&nbsp;
              ✨ Novelty {s.get('novelty',0)}
            </div>
          </td>
        </tr>
        """

    return f"""
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f5;padding:32px 0">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08)">

        <!-- Header -->
        <tr>
          <td style="background:#0a0a0a;padding:28px 24px">
            <div style="color:#fff;font-size:22px;font-weight:800;letter-spacing:-0.5px">📡 NewsRoom Triage Bot</div>
            <div style="color:#888;font-size:13px;margin-top:4px">Top 5 Stories · {generated_fmt}</div>
          </td>
        </tr>

        <!-- Stories -->
        {story_rows}

        <!-- Footer -->
        <tr>
          <td style="padding:20px 24px;background:#fafafa;border-top:1px solid #eee">
            <p style="color:#aaa;font-size:12px;margin:0;line-height:1.6">
              This digest is auto-generated every hour by NewsRoom Triage Bot.
              Stories scored by Claude AI on urgency, relevance, virality, and novelty.<br>
              Built by Sameeruddin Shaik · <a href="https://shaiksameeruddin.com" style="color:#0a0a0a">shaiksameeruddin.com</a>
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>
"""


def send_digest():
    if not os.path.exists(DATA_FILE):
        print("[ERROR] scored_stories.json not found. Run fetcher.py first.")
        return

    with open(DATA_FILE) as f:
        data = json.load(f)

    stories      = data.get("top_stories", [])[:5]
    generated_at = data.get("generated_at", datetime.now(timezone.utc).isoformat())

    if not stories:
        print("[WARN] No stories to send.")
        return

    html = build_html(stories, generated_at)
    now  = datetime.now(timezone.utc).strftime("%b %d · %I:%M %p UTC")

    payload = {
        "from":    FROM_EMAIL,
        "to":      TO_EMAILS,
        "subject": f"📡 Top 5 News Stories Right Now · {now}",
        "html":    html,
    }

    resp = requests.post(
        "https://api.resend.com/emails",
        headers={"Authorization": f"Bearer {RESEND_API_KEY}", "Content-Type": "application/json"},
        json=payload,
        timeout=15,
    )

    if resp.status_code in (200, 201):
        print(f"✅ Digest sent to {TO_EMAILS}")
    else:
        print(f"[ERROR] Resend failed: {resp.status_code} — {resp.text}")


if __name__ == "__main__":
    send_digest()
