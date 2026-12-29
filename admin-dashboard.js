(async function () {
  const ctx = await window.CosmoAdmin.requireAdmin();
  if (!ctx) return;

  const { client, cfg, user } = ctx;
  const { escapeHtml, showToast, getPublicPostUrl, buildWhatsAppShareUrl } = window.CosmoAdmin;

  document.getElementById("dashboard-main").classList.remove("hidden");
  document.getElementById("admin-email-label").textContent = user.email;
  const siteLink = document.getElementById("open-main-site-link");
  if (siteLink && cfg.PUBLIC_SITE_URL) siteLink.href = cfg.PUBLIC_SITE_URL;

  document.getElementById("logout-btn").addEventListener("click", () => {
    window.CosmoAdmin.logoutAdmin();
  });

  function typeBadge(type) {
    if (type === "discussion") return '<span class="badge badge-discussion">Discussion</span>';
    if (type === "paper") return '<span class="badge badge-paper">Paper</span>';
    return '<span class="badge badge-news">News</span>';
  }

  function formatDate(iso) {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  }

  function renderPostRow(post, isPublished) {
    const viewUrl = getPublicPostUrl(post, cfg);
    const waUrl = buildWhatsAppShareUrl(post, cfg);
    const row = document.createElement("article");
    row.className = "post-row";
    row.innerHTML = `
      <div class="post-row-top">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${typeBadge(post.type)}
          <span class="badge ${isPublished ? "badge-published" : "badge-draft"}">${isPublished ? "Published" : "Draft"}</span>
        </div>
        <span style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(formatDate(post.updated_at || post.created_at))}</span>
      </div>
      <h4>${escapeHtml(post.title)}</h4>
      <p>${escapeHtml(post.summary || "No summary yet.")}</p>
      <div class="post-row-actions">
        <a href="/editor?id=${encodeURIComponent(post.id)}" class="btn btn-glass btn-xs">Edit</a>
        ${isPublished ? `
          <a href="${escapeHtml(viewUrl)}" target="_blank" rel="noopener" class="btn btn-glass btn-xs">View ↗</a>
          <button type="button" class="btn btn-glass btn-xs copy-link-btn">Copy Link</button>
          <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-xs">Share to WhatsApp</a>
        ` : ""}
        <button type="button" class="btn btn-danger btn-xs delete-btn">Delete</button>
      </div>
    `;

    const copyBtn = row.querySelector(".copy-link-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(viewUrl);
          showToast("Post link copied!");
        } catch {
          showToast(viewUrl);
        }
      });
    }

    row.querySelector(".delete-btn").addEventListener("click", async () => {
      if (!confirm(`Delete "${post.title}" permanently?`)) return;
      const { error } = await client.from("posts").delete().eq("id", post.id);
      if (error) {
        showToast("Delete failed: " + error.message);
        return;
      }
      showToast("Post deleted.");
      loadPosts();
    });

    return row;
  }

  async function loadPosts() {
    const draftsBox = document.getElementById("drafts-list");
    const pubBox = document.getElementById("published-list");

    const { data, error } = await client
      .from("posts")
      .select("*")
      .order("updated_at", { ascending: false });

    if (error) {
      draftsBox.innerHTML = `<div class="alert alert-error">Failed to load posts: ${escapeHtml(error.message)}</div>`;
      pubBox.innerHTML = "";
      return;
    }

    const all = Array.isArray(data) ? data : [];
    const published = all.filter((p) => p.status === "published");
    const drafts = all.filter((p) => p.status !== "published");

    document.getElementById("stat-published").textContent = String(published.length);
    document.getElementById("stat-drafts").textContent = String(drafts.length);
    document.getElementById("stat-news").textContent = String(all.filter((p) => p.type === "news").length);
    document.getElementById("stat-discussions").textContent = String(all.filter((p) => p.type === "discussion").length);
    document.getElementById("stat-papers").textContent = String(all.filter((p) => p.type === "paper").length);

    draftsBox.innerHTML = "";
    if (drafts.length === 0) {
      draftsBox.innerHTML = '<div class="empty-state">No drafts yet. Click a Create card above to start writing!</div>';
    } else {
      drafts.slice(0, 10).forEach((p) => draftsBox.appendChild(renderPostRow(p, false)));
    }

    pubBox.innerHTML = "";
    if (published.length === 0) {
      pubBox.innerHTML = '<div class="empty-state">No published posts yet. Publish your first post to see it live on cosmoexplorer.com!</div>';
    } else {
      published.slice(0, 10).forEach((p) => pubBox.appendChild(renderPostRow(p, true)));
    }
  }

  document.getElementById("refresh-posts-btn").addEventListener("click", () => {
    showToast("Refreshing posts...");
    loadPosts();
  });

  loadPosts();
})();
