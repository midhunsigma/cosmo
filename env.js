// Vercel Serverless Function: Exposes ONLY safe public Supabase config to the main website.
export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  res.status(200).json({
    SUPABASE_URL: process.env.SUPABASE_URL || "",
    SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY || "",
    PUBLIC_SITE_URL: process.env.PUBLIC_SITE_URL || "https://cosmoexplorer.com"
  });
}
