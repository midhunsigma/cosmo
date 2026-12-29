/**
 * Cosmo Explorer — Public Posts Client
 * Dynamically fetches PUBLISHED posts from Supabase (zero redeploy needed).
 */
window.CosmoPosts = (function () {
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function loadPublicConfig() {
    try {
      const res = await fetch("/api/env?_t=" + Date.now(), { cache: "no-store" });
      if (res.ok) return await res.json();
    } catch {
      // Ignore offline/local errors
    }
    return { SUPABASE_URL: "", SUPABASE_ANON_KEY: "", PUBLIC_SITE_URL: window.location.origin };
  }

  function buildWhatsAppShareUrl(post, siteBase) {
    const base = (siteBase || window.location.origin).replace(/\/+$/, "");
    const url = `${base}/post/${encodeURIComponent(post.slug)}`;
    const lines = [
      "🚀 New on Cosmo Explorer!",
      post.title || "",
      post.summary || "",
      `Read here: ${url}`
    ].filter(Boolean);
    return `https://wa.me/?text=${encodeURIComponent(lines.join("\n"))}`;
  }

  function renderMarkdown(md) {
    const escaped = escapeHtml(md || "");
    const lines = escaped.split("\n");
    let out = "";
    let inList = false;
    let inCode = false;
    let codeBuf = [];

    const inline = (txt) =>
      txt
        .replace(/!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g, '<img src="$2" alt="$1" loading="lazy" style="max-width:100%;border-radius:12px;margin:14px 0;" />')
        .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener" style="color:#38bdf8;text-decoration:underline;">$1</a>')
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\*([^*]+)\*/g, "<em>$1</em>")
        .replace(/`([^`]+)`/g, "<code>$1</code>");

    for (const raw of lines) {
      if (raw.trim().startsWith("```")) {
        if (inList) { out += "</ul>"; inList = false; }
        if (!inCode) { inCode = true; codeBuf = []; }
        else { out += `<pre style="padding:14px;border-radius:10px;background:#03040c;overflow-x:auto;"><code>${codeBuf.join("\n")}</code></pre>`; inCode = false; }
        continue;
      }
      if (inCode) { codeBuf.push(raw); continue; }
      if (raw.startsWith("- ")) {
        if (!inList) { out += "<ul>"; inList = true; }
        out += `<li>${inline(raw.slice(2))}</li>`;
        continue;
      } else if (inList) { out += "</ul>"; inList = false; }

      if (raw.startsWith("### ")) out += `<h3>${inline(raw.slice(4))}</h3>`;
      else if (raw.startsWith("## ")) out += `<h2>${inline(raw.slice(3))}</h2>`;
      else if (raw.startsWith("# ")) out += `<h1>${inline(raw.slice(2))}</h1>`;
      else if (raw.startsWith("&gt; ")) out += `<blockquote style="margin:14px 0;padding:10px 16px;border-left:3px solid #8b5cf6;background:rgba(139,92,246,0.1);">${inline(raw.slice(5))}</blockquote>`;
      else if (raw.trim() === "") out += "";
      else out += `<p>${inline(raw)}</p>`;
    }
    if (inList) out += "</ul>";
    if (inCode) out += `<pre><code>${codeBuf.join("\n")}</code></pre>`;
    return out;
  }

  async function renderListPage(type, title, subtitle) {
    const grid = document.getElementById("public-posts-grid");
    const status = document.getElementById("public-posts-status");
    document.getElementById("public-page-title").textContent = title;
    document.getElementById("public-page-sub").textContent = subtitle;

    const cfg = await loadPublicConfig();
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) {
      status.textContent = "Connect SUPABASE_URL and SUPABASE_ANON_KEY in Vercel Environment Variables to display live published posts.";
      grid.innerHTML = "";
      return;
    }

    const endpoint = `${cfg.SUPABASE_URL.replace(/\/+$/, "")}/rest/v1/posts?type=eq.${encodeURIComponent(type)}&status=eq.published&order=created_at.desc&select=*`;
    try {
      const res = await fetch(endpoint, {
        cache: "no-store",
        headers: {
          apikey: cfg.SUPABASE_ANON_KEY,
          Authorization: `Bearer ${cfg.SUPABASE_ANON_KEY}`
        }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const posts = await res.json();
      if (!Array.isArray(posts) || posts.length === 0) {
        status.textContent = "No published posts yet in this section. Check back soon!";
        grid.innerHTML = "";
        return;
      }

      status.textContent = `${posts.length} published ${posts.length === 1 ? "post" : "posts"} • Live from Cosmo Explorer`;
      grid.innerHTML = posts
        .map((post) => {
          const wa = buildWhatsAppShareUrl(post, cfg.PUBLIC_SITE_URL);
          const date = new Date(post.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
          const cover = post.cover_image
            ? `<img src="${escapeHtml(post.cover_image)}" alt="${escapeHtml(post.title)}" loading="lazy" />`
            : `<img src="/assets/apod-fallback.svg" alt="${escapeHtml(post.title)}" loading="lazy" />`;
          return `
            <article class="story-card reveal visible">
              <div class="story-thumb">
                ${cover}
                <span class="story-tag">${escapeHtml(type)}</span>
              </div>
              <div class="story-body">
                <h3 class="story-title">${escapeHtml(post.title)}</h3>
                <p class="story-excerpt">${escapeHtml(post.summary || "")}</p>
                <div class="story-meta">
                  <span>${escapeHtml(date)}</span>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    <a href="${escapeHtml(wa)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-xs">WhatsApp</a>
                    <a href="/post/${encodeURIComponent(post.slug)}" class="btn btn-primary btn-xs">Read &rarr;</a>
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    } catch (err) {
      status.textContent = `Could not load posts (${err.message}).`;
    }
  }

  async function renderDetailPage() {
    const container = document.getElementById("post-detail-container");
    const params = new URLSearchParams(window.location.search);
    const pathMatch = window.location.pathname.match(/^\/post\/([^/]+)/);
    const slug = params.get("slug") || (pathMatch ? decodeURIComponent(pathMatch[1]) : "");

    if (!slug) {
      container.innerHTML = '<div class="empty-state"><p>Post not found.</p><a href="/" class="btn btn-primary btn-sm">Back to Home</a></div>';
      return;
    }

    const cfg = await loadPublicConfig();
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) {
      container.innerHTML = '<div class="empty-state"><p>Supabase environment variables are not configured yet.</p></div>';
      return;
    }

    const endpoint = `${cfg.SUPABASE_URL.replace(/\/+$/, "")}/rest/v1/posts?slug=eq.${encodeURIComponent(slug)}&status=eq.published&select=*&limit=1`;
    try {
      const res = await fetch(endpoint, {
        cache: "no-store",
        headers: {
          apikey: cfg.SUPABASE_ANON_KEY,
          Authorization: `Bearer ${cfg.SUPABASE_ANON_KEY}`
        }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const rows = await res.json();
      const post = Array.isArray(rows) ? rows[0] : null;
      if (!post) {
        container.innerHTML = '<div class="empty-state"><p>This post does not exist or is still a draft.</p><a href="/" class="btn btn-primary btn-sm">Back to Home</a></div>';
        return;
      }

      document.title = `${post.title} — Cosmo Explorer`;
      const wa = buildWhatsAppShareUrl(post, cfg.PUBLIC_SITE_URL);
      const backHref = post.type === "paper" ? "/papers" : post.type === "discussion" ? "/discussions" : "/news";
      const date = new Date(post.created_at).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });
      const tags = Array.isArray(post.tags) ? post.tags : [];
      const atts = Array.isArray(post.attachments) ? post.attachments : [];
      const journalMeta = atts.find((a) => a && a.kind === "journal");
      const files = atts.filter((a) => a && a.url && a.kind !== "journal");

      container.innerHTML = `
        <a href="${backHref}" class="btn btn-glass btn-xs" style="margin-bottom:18px;">&larr; Back to ${escapeHtml(post.type)}</a>
        <article class="panel" style="padding:32px;border-radius:20px;border:1px solid var(--border-subtle);background:var(--bg-card);">
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px;">
            <span class="story-tag">${escapeHtml(post.type)}</span>
            <span style="font-size:0.85rem;color:var(--text-muted);">${escapeHtml(date)}</span>
          </div>
          <h1 style="font-size:clamp(1.8rem,3.6vw,2.6rem);margin-bottom:12px;">${escapeHtml(post.title)}</h1>
          <p style="font-size:1.08rem;color:var(--text-secondary);margin-bottom:20px;">${escapeHtml(post.summary || "")}</p>
          ${post.cover_image ? `<img src="${escapeHtml(post.cover_image)}" alt="${escapeHtml(post.title)}" style="width:100%;max-height:460px;object-fit:cover;border-radius:14px;margin-bottom:24px;" />` : ""}
          ${post.type === "paper" ? `
            <div style="padding:14px 16px;border-radius:12px;background:rgba(249,115,22,0.1);border:1px solid rgba(249,115,22,0.35);margin-bottom:20px;font-size:0.9rem;">
              ${post.authors ? `<div><strong>Authors:</strong> ${escapeHtml(post.authors)}</div>` : ""}
              ${journalMeta?.value ? `<div><strong>Journal / Source:</strong> ${escapeHtml(journalMeta.value)}</div>` : ""}
              ${post.paper_link ? `<div style="margin-top:6px;"><a href="${escapeHtml(post.paper_link)}" target="_blank" rel="noopener" class="btn btn-glass btn-xs">Original Paper ↗</a></div>` : ""}
            </div>
          ` : ""}
          <div class="modal-article-content">${renderMarkdown(post.content)}</div>
          ${files.length > 0 ? `
            <div style="margin-top:24px;padding-top:16px;border-top:1px solid var(--border-subtle);">
              <h3 style="margin-bottom:10px;">Attachments &amp; Downloads</h3>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${files.map((f) => `<a href="${escapeHtml(f.url)}" target="_blank" rel="noopener" class="btn btn-glass btn-sm">📎 ${escapeHtml(f.name || "Download File")}</a>`).join("")}
              </div>
            </div>
          ` : ""}
          ${tags.length > 0 ? `<div style="margin-top:20px;display:flex;flex-wrap:wrap;gap:8px;">${tags.map((t) => `<span class="story-tag">#${escapeHtml(t.replace(/^#/, ""))}</span>`).join("")}</div>` : ""}
          <div style="margin-top:28px;padding-top:18px;border-top:1px solid var(--border-subtle);display:flex;flex-wrap:wrap;gap:10px;">
            <a href="${escapeHtml(wa)}" target="_blank" rel="noopener" class="btn btn-whatsapp">Share to WhatsApp</a>
            <button type="button" id="copy-post-url-btn" class="btn btn-glass">Copy Link</button>
          </div>
        </article>
      `;

      document.getElementById("copy-post-url-btn")?.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          alert("Post link copied!");
        } catch {
          alert(window.location.href);
        }
      });
    } catch (err) {
      container.innerHTML = `<div class="empty-state"><p>Error loading post: ${escapeHtml(err.message)}</p></div>`;
    }
  }

  return { renderListPage, renderDetailPage };
})();
