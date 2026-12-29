(async function () {
  const ctx = await window.CosmoAdmin.requireAdmin();
  if (!ctx) return;

  const { client, cfg } = ctx;
  const {
    escapeHtml,
    showToast,
    slugify,
    renderMarkdown,
    getPublicPostUrl,
    buildWhatsAppShareUrl
  } = window.CosmoAdmin;

  document.getElementById("editor-main").classList.remove("hidden");

  const params = new URLSearchParams(window.location.search);
  let editingId = params.get("id") || null;
  let attachments = [];
  let slugEditedManually = false;
  let emojiTargetId = "post-content";

  const typeEl = document.getElementById("post-type");
  const statusEl = document.getElementById("post-status");
  const titleEl = document.getElementById("post-title");
  const slugEl = document.getElementById("post-slug");
  const summaryEl = document.getElementById("post-summary");
  const contentEl = document.getElementById("post-content");
  const coverUrlEl = document.getElementById("post-cover-url");
  const coverPreview = document.getElementById("cover-preview");
  const tagsEl = document.getElementById("post-tags");
  const authorsEl = document.getElementById("paper-authors");
  const journalEl = document.getElementById("paper-journal");
  const paperLinkEl = document.getElementById("paper-link");
  const paperExtra = document.getElementById("paper-extra-fields");
  const alertBox = document.getElementById("editor-alert");

  function showAlert(msg) {
    alertBox.textContent = msg;
    alertBox.classList.remove("hidden");
  }
  function clearAlert() {
    alertBox.classList.add("hidden");
  }

  function syncTypeUi() {
    const t = typeEl.value;
    paperExtra.classList.toggle("hidden", t !== "paper");
    const label = t === "paper" ? "Research Paper Summary" : t === "discussion" ? "Discussion Post" : "News";
    document.getElementById("editor-heading").textContent = editingId ? `Edit ${label}` : `Create ${label}`;
  }

  // Init type from URL query param
  const initialType = params.get("type");
  if (["news", "discussion", "paper"].includes(initialType)) {
    typeEl.value = initialType;
  }
  syncTypeUi();
  typeEl.addEventListener("change", syncTypeUi);

  // Auto-slug from title
  titleEl.addEventListener("input", () => {
    if (!slugEditedManually) slugEl.value = slugify(titleEl.value);
  });
  slugEl.addEventListener("input", () => {
    slugEditedManually = slugEl.value.trim().length > 0;
  });

  // Cover preview
  function updateCoverPreview() {
    const url = coverUrlEl.value.trim();
    if (url) {
      coverPreview.src = url;
      coverPreview.classList.remove("hidden");
    } else {
      coverPreview.classList.add("hidden");
    }
  }
  coverUrlEl.addEventListener("input", updateCoverPreview);

  // Helper: insert text at cursor
  function insertAtCursor(el, snippet) {
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    el.value = el.value.slice(0, start) + snippet + el.value.slice(end);
    el.focus();
    el.selectionStart = el.selectionEnd = start + snippet.length;
  }

  // Formatting toolbar
  document.querySelectorAll("[data-fmt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const start = contentEl.selectionStart ?? 0;
      const end = contentEl.selectionEnd ?? 0;
      const sel = contentEl.value.slice(start, end);
      const map = {
        bold: `**${sel || "bold text"}**`,
        italic: `*${sel || "italic text"}*`,
        h2: `\n## ${sel || "Section Heading"}\n`,
        h3: `\n### ${sel || "Subheading"}\n`,
        list: `\n- ${sel || "List item"}\n`,
        quote: `\n> ${sel || "Quote text"}\n`,
        link: `[${sel || "link text"}](https://)`,
        code: `\n\`\`\`\n${sel || "code here"}\n\`\`\`\n`
      };
      insertAtCursor(contentEl, map[btn.dataset.fmt] || "");
    });
  });

  // Emoji Picker
  const EMOJIS = ["🚀", "🪐", "🌌", "🔭", "✨", "⭐", "🌙", "☀️", "☄️", "🛰️", "👨‍🚀", "🛸", "🕳️", "🔥", "🌍", "🧠", "📄", "📎", "💡", "🎯", "⚡", "❤️", "👀", "🎉"];
  const emojiPop = document.getElementById("emoji-popover");
  EMOJIS.forEach((em) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "emoji-btn";
    b.textContent = em;
    b.addEventListener("click", () => {
      const target = document.getElementById(emojiTargetId);
      insertAtCursor(target, em);
      emojiPop.classList.add("hidden");
    });
    emojiPop.appendChild(b);
  });

  document.getElementById("content-emoji-btn").addEventListener("click", () => {
    emojiTargetId = "post-content";
    emojiPop.classList.toggle("hidden");
  });
  document.getElementById("title-emoji-btn").addEventListener("click", () => {
    emojiTargetId = "post-title";
    emojiPop.classList.toggle("hidden");
  });

  // Supabase Storage Upload
  async function uploadToStorage(file, folder = "uploads") {
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
    const path = `${folder}/${Date.now()}-${safeName}`;
    const bucket = cfg.STORAGE_BUCKET || "cosmo-media";

    showToast(`Uploading ${file.name}...`);
    const { error } = await client.storage.from(bucket).upload(path, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type || "application/octet-stream"
    });
    if (error) {
      throw new Error(`Upload failed (check Supabase bucket "${bucket}" & RLS): ${error.message}`);
    }
    const { data } = client.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  }

  function renderAttachments() {
    const list = document.getElementById("attachments-list");
    if (attachments.length === 0) {
      list.innerHTML = '<div class="empty-state" style="padding:14px;">No attachments yet.</div>';
      return;
    }
    list.innerHTML = "";
    attachments.forEach((att, idx) => {
      const row = document.createElement("div");
      row.className = "attachment-item";
      row.innerHTML = `
        <a href="${escapeHtml(att.url)}" target="_blank" rel="noopener" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">📎 ${escapeHtml(att.name)}</a>
        <div style="display:flex;gap:6px;flex-shrink:0;">
          <button type="button" class="btn btn-glass btn-xs insert-att">Insert</button>
          <button type="button" class="btn btn-danger btn-xs del-att">&times;</button>
        </div>
      `;
      row.querySelector(".insert-att").addEventListener("click", () => {
        insertAtCursor(contentEl, `\n[📎 Download ${att.name}](${att.url})\n`);
      });
      row.querySelector(".del-att").addEventListener("click", () => {
        attachments.splice(idx, 1);
        renderAttachments();
      });
      list.appendChild(row);
    });
  }

  async function handleUploadedFile(file, targetMode = "inline") {
    try {
      clearAlert();
      const isImage = file.type.startsWith("image/");
      const folder = isImage ? "images" : "papers";
      const url = await uploadToStorage(file, folder);

      if (targetMode === "cover" && isImage) {
        coverUrlEl.value = url;
        updateCoverPreview();
        showToast("Cover image uploaded!");
      } else if (isImage) {
        insertAtCursor(contentEl, `\n![${file.name}](${url})\n`);
        showToast("Image uploaded & inserted!");
      } else {
        attachments.push({ name: file.name, url, type: file.type || "file", size: file.size || 0 });
        renderAttachments();
        insertAtCursor(contentEl, `\n[📎 Download ${file.name}](${url})\n`);
        showToast("File attached & download link inserted!");
      }
    } catch (err) {
      showAlert(err.message);
    }
  }

  // File input triggers
  document.getElementById("cover-file-input").addEventListener("change", (e) => {
    const f = e.target.files?.[0];
    if (f) handleUploadedFile(f, "cover");
    e.target.value = "";
  });

  document.getElementById("insert-image-btn").addEventListener("click", () => {
    document.getElementById("inline-image-input").click();
  });
  document.getElementById("inline-image-input").addEventListener("change", (e) => {
    const f = e.target.files?.[0];
    if (f) handleUploadedFile(f, "inline");
    e.target.value = "";
  });

  document.getElementById("attach-file-btn").addEventListener("click", () => {
    document.getElementById("attachment-input").click();
  });
  document.getElementById("attachment-input").addEventListener("change", (e) => {
    const f = e.target.files?.[0];
    if (f) handleUploadedFile(f, "file");
    e.target.value = "";
  });
  document.getElementById("paper-pdf-input").addEventListener("change", (e) => {
    const f = e.target.files?.[0];
    if (f) handleUploadedFile(f, "file");
    e.target.value = "";
  });

  // Drag & Drop onto dropzone + textarea
  const dropzone = document.getElementById("content-dropzone");
  [dropzone, contentEl].forEach((zone) => {
    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });
    zone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      const files = Array.from(e.dataTransfer?.files || []);
      files.forEach((f) => handleUploadedFile(f, f.type.startsWith("image/") ? "inline" : "file"));
    });
  });

  // Load existing post if editing
  if (editingId) {
    const { data, error } = await client.from("posts").select("*").eq("id", editingId).single();
    if (error || !data) {
      showAlert("Could not load post for editing: " + (error?.message || "Not found"));
    } else {
      typeEl.value = data.type || "news";
      statusEl.value = data.status || "draft";
      titleEl.value = data.title || "";
      slugEl.value = data.slug || "";
      slugEditedManually = true;
      summaryEl.value = data.summary || "";
      contentEl.value = data.content || "";
      coverUrlEl.value = data.cover_image || "";
      updateCoverPreview();
      tagsEl.value = Array.isArray(data.tags) ? data.tags.join(", ") : "";
      authorsEl.value = data.authors || "";
      paperLinkEl.value = data.paper_link || "";
      // Parse journal/source if stored in attachments meta or leave editable
      if (Array.isArray(data.attachments)) {
        const journalMeta = data.attachments.find((a) => a && a.kind === "journal");
        if (journalMeta) journalEl.value = journalMeta.value || "";
        attachments = data.attachments.filter((a) => !a || a.kind !== "journal");
        renderAttachments();
      }
      syncTypeUi();
    }
  }

  // Live Preview Modal
  document.getElementById("preview-btn").addEventListener("click", () => {
    const body = document.getElementById("preview-body");
    const coverHtml = coverUrlEl.value.trim()
      ? `<img src="${escapeHtml(coverUrlEl.value.trim())}" alt="Cover" style="width:100%;max-height:360px;object-fit:cover;border-radius:12px;" />`
      : "";
    const paperMeta = typeEl.value === "paper"
      ? `<div style="margin:12px 0;padding:12px;border-radius:10px;background:rgba(249,115,22,0.1);border:1px solid rgba(249,115,22,0.35);font-size:0.88rem;">
          ${authorsEl.value ? `<strong>Authors:</strong> ${escapeHtml(authorsEl.value)}<br/>` : ""}
          ${journalEl.value ? `<strong>Journal / Source:</strong> ${escapeHtml(journalEl.value)}<br/>` : ""}
          ${paperLinkEl.value ? `<a href="${escapeHtml(paperLinkEl.value)}" target="_blank" rel="noopener">Original Paper Link ↗</a>` : ""}
        </div>`
      : "";

    body.innerHTML = `
      <span class="badge badge-${escapeHtml(typeEl.value)}">${escapeHtml(typeEl.value)}</span>
      <h1>${escapeHtml(titleEl.value || "Untitled Post")}</h1>
      <p style="color:var(--text-secondary);font-size:1.05rem;">${escapeHtml(summaryEl.value || "")}</p>
      ${coverHtml}
      ${paperMeta}
      <div style="margin-top:16px;">${renderMarkdown(contentEl.value)}</div>
    `;
    document.getElementById("preview-modal").classList.remove("hidden");
  });

  // Close modals
  document.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", () => {
      document.getElementById(el.dataset.close).classList.add("hidden");
    });
  });

  // Save Draft / Publish
  async function savePost(targetStatus) {
    clearAlert();
    const title = titleEl.value.trim();
    const slug = (slugEl.value.trim() || slugify(title));
    if (!title || !slug) {
      showAlert("Title and slug are required.");
      return;
    }

    const tags = tagsEl.value
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const packedAttachments = [...attachments];
    if (typeEl.value === "paper" && journalEl.value.trim()) {
      packedAttachments.push({ kind: "journal", value: journalEl.value.trim() });
    }

    const payload = {
      title,
      slug,
      type: typeEl.value,
      cover_image: coverUrlEl.value.trim() || null,
      summary: summaryEl.value.trim(),
      content: contentEl.value,
      tags,
      authors: typeEl.value === "paper" ? authorsEl.value.trim() || null : null,
      paper_link: typeEl.value === "paper" ? paperLinkEl.value.trim() || null : null,
      attachments: packedAttachments,
      status: targetStatus
    };

    const draftBtn = document.getElementById("save-draft-btn");
    const pubBtn = document.getElementById("publish-btn");
    draftBtn.disabled = pubBtn.disabled = true;

    let res;
    if (editingId) {
      res = await client.from("posts").update(payload).eq("id", editingId).select().single();
    } else {
      res = await client.from("posts").insert(payload).select().single();
    }

    draftBtn.disabled = pubBtn.disabled = false;

    if (res.error) {
      showAlert("Save failed: " + res.error.message);
      return;
    }

    editingId = res.data.id;
    statusEl.value = targetStatus;
    history.replaceState(null, "", `/editor?id=${encodeURIComponent(editingId)}`);
    syncTypeUi();

    if (targetStatus === "published") {
      const postUrl = getPublicPostUrl(res.data, cfg);
      const waUrl = buildWhatsAppShareUrl(res.data, cfg);
      document.getElementById("success-summary").textContent = `"${res.data.title}" is now live at ${postUrl}`;
      document.getElementById("success-view-btn").href = postUrl;
      document.getElementById("success-wa-btn").href = waUrl;
      document.getElementById("success-copy-btn").onclick = async () => {
        try {
          await navigator.clipboard.writeText(postUrl);
          showToast("Post link copied!");
        } catch {
          showToast(postUrl);
        }
      };
      document.getElementById("success-modal").classList.remove("hidden");
    } else {
      showToast("Draft saved to Supabase!");
    }
  }

  document.getElementById("save-draft-btn").addEventListener("click", () => savePost("draft"));
  document.getElementById("publish-btn").addEventListener("click", () => savePost("published"));
})();
