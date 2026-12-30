// Vercel Serverless Function: Live Multi-Source Space News Aggregator
// Fetches NASA, Space.com, ESA, Spaceflight News API, and r/cosmoexplorers

function stripHtml(html) {
  return String(html || "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block, tag) {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match ? stripHtml(match[1]) : "";
}

function parseRssItems(xml, sourceName, defaultTag) {
  const items = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const block of itemMatches.slice(0, 8)) {
    const title = extractTag(block, "title");
    const link = extractTag(block, "link");
    const description = extractTag(block, "description") || extractTag(block, "content:encoded");
    const pubDate = extractTag(block, "pubDate") || extractTag(block, "dc:date");
    if (!title || !link) continue;

    const parsedDate = pubDate ? new Date(pubDate) : new Date();
    items.push({
      id: `${sourceName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Buffer.from(link).toString("base64").slice(0, 12)}`,
      kind: "space",
      source: sourceName,
      title,
      summary: description ? description.slice(0, 220) : `Latest update from ${sourceName}.`,
      publishedAt: Number.isNaN(parsedDate.getTime()) ? new Date().toISOString() : parsedDate.toISOString(),
      url: link,
      tags: [defaultTag, "#NASA"]
    });
  }
  return items;
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 5500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        "User-Agent": "CosmoExplorer/2.0 (+https://cosmo-explorer.vercel.app)",
        ...(options.headers || {})
      }
    });
    clearTimeout(timer);
    return res;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  const sourcesStatus = {};
  const tasks = [
    // 1. NASA Breaking News RSS
    fetchWithTimeout("https://www.nasa.gov/rss/dyn/breaking_news.rss")
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((xml) => {
        const items = parseRssItems(xml, "NASA", "#NASA");
        sourcesStatus.nasa = items.length;
        return items;
      })
      .catch(() => {
        sourcesStatus.nasa = 0;
        return [];
      }),

    // 2. Space.com RSS
    fetchWithTimeout("https://www.space.com/feeds/all")
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((xml) => {
        const items = parseRssItems(xml, "Space.com", "#JamesWebb");
        sourcesStatus.spaceCom = items.length;
        return items;
      })
      .catch(() => {
        sourcesStatus.spaceCom = 0;
        return [];
      }),

    // 3. ESA Space News RSS
    fetchWithTimeout("https://www.esa.int/rssfeed/Our_Activities/Space_News")
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((xml) => {
        const items = parseRssItems(xml, "ESA", "#MilkyWay");
        sourcesStatus.esa = items.length;
        return items;
      })
      .catch(() => {
        sourcesStatus.esa = 0;
        return [];
      }),

    // 4. Spaceflight News API v4
    fetchWithTimeout("https://api.spaceflightnewsapi.net/v4/articles/?limit=10")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((json) => {
        const results = Array.isArray(json?.results) ? json.results : [];
        sourcesStatus.spaceflightNews = results.length;
        return results.map((item) => ({
          id: `snapi-${item.id}`,
          kind: "space",
          source: item.news_site || "Spaceflight News",
          title: item.title,
          summary: item.summary || "Read the full breaking spaceflight dispatch.",
          publishedAt: item.published_at || new Date().toISOString(),
          url: item.url || "https://science.nasa.gov/",
          tags: ["#NASA"]
        }));
      })
      .catch(() => {
        sourcesStatus.spaceflightNews = 0;
        return [];
      }),

    // 5. Reddit r/cosmoexplorers
    fetchWithTimeout("https://www.reddit.com/r/cosmoexplorers/new.json?limit=6&raw_json=1")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((json) => {
        const children = Array.isArray(json?.data?.children) ? json.data.children : [];
        const items = children
          .filter((c) => c?.data && !c.data.stickied)
          .map(({ data }) => ({
            id: `reddit-${data.id}`,
            kind: "cosmo",
            source: "Reddit r/cosmoexplorers",
            title: data.title,
            summary: data.selftext
              ? data.selftext.slice(0, 200)
              : `Posted in r/cosmoexplorers • ${data.ups || 0} upvotes`,
            publishedAt: data.created_utc
              ? new Date(data.created_utc * 1000).toISOString()
              : new Date().toISOString(),
            url: `https://www.reddit.com${data.permalink}`,
            tags: ["#CosmoExplorer"]
          }));
        sourcesStatus.reddit = items.length;
        return items;
      })
      .catch(() => {
        sourcesStatus.reddit = 0;
        return [];
      })
  ];

  const settled = await Promise.all(tasks);
  const merged = settled.flat();

  // Deduplicate by title and sort newest-first
  const seenTitles = new Set();
  const unique = [];
  for (const item of merged) {
    const key = item.title.toLowerCase().trim();
    if (!seenTitles.has(key)) {
      seenTitles.add(key);
      unique.push(item);
    }
  }

  unique.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  res.status(200).json({
    ok: true,
    fetchedAt: new Date().toISOString(),
    sources: sourcesStatus,
    items: unique.slice(0, 24)
  });
}
