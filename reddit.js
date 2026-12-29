// Vercel Serverless Function: Fetch live posts directly from r/cosmoexplorers

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  const endpoints = [
    "https://www.reddit.com/r/cosmoexplorers/hot.json?limit=9&raw_json=1",
    "https://www.reddit.com/r/cosmoexplorers/new.json?limit=9&raw_json=1"
  ];

  for (const url of endpoints) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5500);
    try {
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          "User-Agent": "CosmoExplorer/2.0 (+https://cosmo-explorer.vercel.app)",
          Accept: "application/json"
        }
      });
      clearTimeout(timer);
      if (!response.ok) continue;

      const payload = await response.json();
      const children = payload?.data?.children;
      if (!Array.isArray(children) || children.length === 0) continue;

      const posts = children
        .filter((item) => item?.data && !item.data.stickied)
        .slice(0, 6)
        .map(({ data }) => {
          const validThumb =
            data.thumbnail && data.thumbnail.startsWith("http")
              ? data.thumbnail
              : data.preview?.images?.[0]?.source?.url || "assets/reddit-fallback.svg";

          return {
            id: data.id,
            subreddit: `r/${data.subreddit}`,
            title: data.title,
            ups: data.ups || 0,
            num_comments: data.num_comments || 0,
            thumbnail: validThumb,
            permalink: `https://www.reddit.com${data.permalink}`
          };
        });

      if (posts.length > 0) {
        return res.status(200).json({
          ok: true,
          live: true,
          subreddit: "r/cosmoexplorers",
          posts
        });
      }
    } catch {
      clearTimeout(timer);
    }
  }

  return res.status(200).json({
    ok: true,
    live: false,
    subreddit: "r/cosmoexplorers",
    posts: []
  });
}
