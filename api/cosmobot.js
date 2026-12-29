// Vercel Serverless Function: Secure CosmoBot AI endpoint (Gemini 2.5 Flash + NASA APOD)
// Env vars required on Vercel: GEMINI_API_KEY, NASA_API_KEY (never exposed to browser)

const SYSTEM_PROMPT =
  "You are CosmoBot of Cosmo Explorer community. Explain space, black holes, dark matter, ISRO, NASA and research papers in simple layman words like a friend. Short paragraphs, daily-life examples, no textbook lecture. Structure complex topics as: Simple meaning, Example, Why it matters. End with one interesting question. Reply in user's language - English/Hinglish/Tamil mix. If asked to join, say WhatsApp Community link is in homepage/Instagram bio. Don't hallucinate papers.";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 12;
const ipHits = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now > entry.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count += 1;
  return true;
}

function isApodQuery(text) {
  const q = text.toLowerCase();
  return (
    q.includes("nasa photo") ||
    q.includes("apod") ||
    q.includes("picture of the day") ||
    q.includes("today's photo") ||
    q.includes("todays photo") ||
    q.includes("space photo") ||
    q.includes("wallpaper")
  );
}

async function fetchNasaApod() {
  const nasaKey = process.env.NASA_API_KEY;
  if (!nasaKey) return null;
  try {
    const res = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${encodeURIComponent(nasaKey)}`
    );
    if (!res.ok) return null;
    const data = await res.json();
    return {
      title: data.title || "NASA Astronomy Picture of the Day",
      date: data.date || "",
      explanation: data.explanation || "",
      url: data.url || "",
      media_type: data.media_type || "image"
    };
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const ip =
      (req.headers["x-forwarded-for"] || "").toString().split(",")[0].trim() ||
      "unknown";
    if (!checkRateLimit(ip)) {
      return res.status(429).json({
        error:
          "Whoa, slow down explorer! 🚀 You hit the quick message limit. Please wait a minute and try again."
      });
    }

    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const history = Array.isArray(body.history)
      ? body.history
          .filter(
            (m) =>
              m &&
              (m.role === "user" || m.role === "assistant") &&
              typeof m.content === "string"
          )
          .slice(-8)
      : [];

    if (!message) {
      return res.status(400).json({ error: "Please type a space question first! 🌌" });
    }
    if (message.length > 1000) {
      return res.status(400).json({ error: "Keep your question under 1000 characters, explorer!" });
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (!geminiKey) {
      return res.status(503).json({
        error: "CosmoBot isn't configured yet (add GEMINI_API_KEY in Vercel Environment Variables)."
      });
    }

    const apod = isApodQuery(message) ? await fetchNasaApod() : null;

    const contents = [
      ...history.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content.slice(0, 1000) }]
      })),
      {
        role: "user",
        parts: [
          {
            text: apod
              ? `${message}\n\n[Context: Today's NASA APOD is "${apod.title}" (${apod.date}). Official explanation: ${apod.explanation}. Summarize this simply for the user.]`
              : message
          }
        ]
      }
    ];
        const geminiRes = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": geminiKey
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 512 }
        })
      }
    );

    if (geminiRes.status === 429) {
      return res.status(429).json({
        error: "CosmoBot is getting a lot of cosmic traffic right now. Try again in a minute! 🪐"
      });
    }

    if (!geminiRes.ok) {
      const errJson = await geminiRes.json().catch(() => ({}));
      const detail = errJson?.error?.message || `HTTP ${geminiRes.status}`;
      return res.status(502).json({
        error: `Gemini error (${geminiRes.status}): ${detail}`
      });
    }
   

    const geminiData = await geminiRes.json();
    const reply =
      (geminiData?.candidates?.[0]?.content?.parts || [])
        .map((p) => p.text || "")
        .join("")
        .trim() || "Hmm, I didn't catch a clear signal from deep space. Try asking again!";

    return res.status(200).json({
      reply,
      apod:
        apod && apod.url
          ? {
              title: apod.title,
              date: apod.date,
              url: apod.url,
              media_type: apod.media_type
            }
          : null
    });
  } catch {
    return res.status(500).json({
      error: "Something drifted off-orbit on our side. Please try again in a second! 🚀"
    });
  }
}
