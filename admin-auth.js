/**
 * Cosmo Explorer Admin — Auth, Supabase Client & Share Helpers
 * Private owner-only access. Disables public signup.
 */
window.CosmoAdmin = (function () {
  let supabaseClient = null;

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 3000);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function initClient() {
    const cfg = await window.loadCosmoAdminConfig();
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) {
      return { client: null, cfg, missingConfig: true };
    }
    if (!window.supabase || !window.supabase.createClient) {
      throw new Error("Supabase JS SDK failed to load from CDN.");
    }
    if (!supabaseClient) {
      supabaseClient = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: false
        }
      });
    }
    return { client: supabaseClient, cfg, missingConfig: false };
  }

  function isAllowedAdmin(user, cfg) {
    if (!user || !user.email) return false;
    const configuredEmail = (cfg.ADMIN_EMAIL || "").trim().toLowerCase();
    // If ADMIN_EMAIL is set in env vars, enforce exact match
    if (configuredEmail) {
      return user.email.trim().toLowerCase() === configuredEmail;
    }
    return true;
  }

  async function requireAdmin() {
    const { client, cfg, missingConfig } = await initClient();
    if (missingConfig) {
      window.location.replace("/login");
      return null;
    }

    const { data, error } = await client.auth.getSession();
    const session = data?.session;
    if (error || !session || !isAllowedAdmin(session.user, cfg)) {
      if (session && !isAllowedAdmin(session.user, cfg)) {
        await client.auth.signOut();
      }
      window.location.replace("/login");
      return null;
    }

    return { client, cfg, session, user: session.user };
  }

  async function logoutAdmin() {
    try {
      const { client } = await initClient();
      if (client) await client.auth.signOut();
    } finally {
      window.location.replace("/login");
    }
  }

  function slugify(title) {
    return String(title || "")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80);
  }

  function getPublicPostUrl(post, cfg) {
    const base = ((cfg && cfg.PUBLIC_SITE_URL) || window.COSMO_ADMIN_CONFIG.PUBLIC_SITE_URL || "https://cosmoexplorer.com").replace(/\/+$/, "");
    return `${base}/post/${encodeURIComponent(post.slug)}`;
  }

  function getPublicCategoryUrl(type, cfg) {
    const base = ((cfg && cfg.PUBLIC_SITE_URL) || window.COSMO_ADMIN_CONFIG.PUBLIC_SITE_URL || "https://cosmoexplorer.com").replace(/\/+$/, "");
    if (type === "discussion") return `${base}/discussions`;
    if (type === "paper") return `${base}/papers`;
    return `${base}/news`;
  }

  function buildWhatsAppShareUrl(post, cfg) {
    const url = getPublicPostUrl(post, cfg);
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
        .replace(/!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)/g, '<img src="$2" alt="$1" loading="lazy" />')
        .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\*([^*]+)\*/g, "<em>$1</em>")
        .replace(/`([^`]+)`/g, "<code>$1</code>");

    for (const raw of lines) {
      if (raw.trim().startsWith("```")) {
        if (inList) { out += "</ul>"; inList = false; }
        if (!inCode) {
          inCode = true;
          codeBuf = [];
        } else {
          out += `<pre><code>${codeBuf.join("\n")}</code></pre>`;
          inCode = false;
        }
        continue;
      }
      if (inCode) { codeBuf.push(raw); continue; }

      if (raw.startsWith("- ")) {
        if (!inList) { out += "<ul>"; inList = true; }
        out += `<li>${inline(raw.slice(2))}</li>`;
        continue;
      } else if (inList) {
        out += "</ul>";
        inList = false;
      }

      if (raw.startsWith("### ")) out += `<h3>${inline(raw.slice(4))}</h3>`;
      else if (raw.startsWith("## ")) out += `<h2>${inline(raw.slice(3))}</h2>`;
      else if (raw.startsWith("# ")) out += `<h1>${inline(raw.slice(2))}</h1>`;
      else if (raw.startsWith("&gt; ")) out += `<blockquote>${inline(raw.slice(5))}</blockquote>`;
      else if (raw.trim() === "") out += "";
      else out += `<p>${inline(raw)}</p>`;
    }
    if (inList) out += "</ul>";
    if (inCode) out += `<pre><code>${codeBuf.join("\n")}</code></pre>`;
    return out;
  }

  return {
    initClient,
    isAllowedAdmin,
    requireAdmin,
    logoutAdmin,
    slugify,
    getPublicPostUrl,
    getPublicCategoryUrl,
    buildWhatsAppShareUrl,
    renderMarkdown,
    escapeHtml,
    showToast
  };
})();
