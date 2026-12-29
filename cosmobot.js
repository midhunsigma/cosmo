(function () {
  if (document.getElementById("cosmobot-root")) return;

  const STORAGE_KEY = "cosmobot_chat_history_v1";
  const CHIPS = [
    "Explain Black Hole simply",
    "Today's NASA Photo",
    "Latest Space News",
    "Join WhatsApp Community"
  ];
  const WELCOME = {
    role: "assistant",
    content:
      "Hey explorer! 🚀 I'm **CosmoBot** from Cosmo Explorer. Ask me anything about black holes, dark matter, ISRO, NASA, or today's space photo — in English, Hinglish, or Tamil!"
  };

  let messages = [WELCOME];
  let open = false;
  let loading = false;

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (Array.isArray(saved) && saved.length > 0) messages = saved;
  } catch {}

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {}
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatText(text) {
    return escapeHtml(text)
      .split("\n")
      .map((line) => `<p>${line.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")}</p>`)
      .join("");
  }

  const root = document.createElement("div");
  root.id = "cosmobot-root";
  root.innerHTML = `
    <div id="cb-window" class="cb-window cb-hidden" role="dialog" aria-label="CosmoBot Space AI Chat">
      <div class="cb-header">
        <div class="cb-brand">
          <div class="cb-avatar">🚀<span class="cb-online-dot"></span></div>
          <div>
            <div class="cb-brand-top">COSMO EXPLORER</div>
            <div class="cb-brand-sub">CosmoBot - Your Space AI</div>
          </div>
        </div>
        <div class="cb-header-actions">
          <button id="cb-clear" class="cb-btn-ghost" type="button">Clear</button>
          <button id="cb-close" class="cb-btn-ghost" type="button" aria-label="Close">✕</button>
        </div>
      </div>
      <div id="cb-messages" class="cb-messages"></div>
      <div id="cb-chips" class="cb-chips"></div>
      <form id="cb-form" class="cb-form">
        <input id="cb-input" class="cb-input" type="text" placeholder="Ask about space, NASA, black holes..." autocomplete="off" />
        <button id="cb-send" class="cb-send" type="submit" aria-label="Send">➤</button>
      </form>
    </div>
    <div class="cb-fab-wrap">
      <div id="cb-tooltip" class="cb-tooltip">Ask CosmoBot</div>
      <button id="cb-fab" class="cb-fab" type="button" aria-label="Ask CosmoBot">
        <span id="cb-pulse" class="cb-pulse"></span>
        <span id="cb-fab-icon" style="position:relative;z-index:1;">🚀</span>
        <span class="cb-online-dot"></span>
      </button>
    </div>
  `;
  document.body.appendChild(root);

  const win = document.getElementById("cb-window");
  const msgEl = document.getElementById("cb-messages");
  const chipsEl = document.getElementById("cb-chips");
  const form = document.getElementById("cb-form");
  const input = document.getElementById("cb-input");
  const sendBtn = document.getElementById("cb-send");
  const fab = document.getElementById("cb-fab");
  const fabIcon = document.getElementById("cb-fab-icon");
  const pulse = document.getElementById("cb-pulse");
  const tooltip = document.getElementById("cb-tooltip");

  function render() {
    msgEl.innerHTML = messages
      .map((m) => {
        const isUser = m.role === "user";
        let apodHtml = "";
        if (m.apod && m.apod.url) {
          apodHtml =
            m.apod.media_type === "video"
              ? `<div class="cb-apod-card"><div class="cb-apod-meta"><a href="${escapeHtml(m.apod.url)}" target="_blank" rel="noopener" style="color:#38bdf8;">Watch NASA Video: ${escapeHtml(m.apod.title)}</a></div></div>`
              : `<div class="cb-apod-card"><img src="${escapeHtml(m.apod.url)}" alt="${escapeHtml(m.apod.title)}" loading="lazy" /><div class="cb-apod-meta"><strong>${escapeHtml(m.apod.title)}</strong>${m.apod.date ? " • " + escapeHtml(m.apod.date) : ""}</div></div>`;
        }
        return `<div class="cb-row ${isUser ? "cb-row-user" : "cb-row-bot"}"><div class="cb-bubble ${isUser ? "cb-bubble-user" : "cb-bubble-bot"}">${formatText(m.content)}${apodHtml}</div></div>`;
      })
      .join("");

    if (loading) {
      msgEl.innerHTML += `<div class="cb-row cb-row-bot"><div class="cb-bubble cb-bubble-bot cb-typing"><span></span><span></span><span></span></div></div>`;
    }
    msgEl.scrollTop = msgEl.scrollHeight;
  }

  function setOpen(next) {
    open = next;
    win.classList.toggle("cb-hidden", !open);
    fabIcon.textContent = open ? "✕" : "🚀";
    pulse.style.display = open ? "none" : "block";
    tooltip.style.display = open ? "none" : "block";
    if (open) {
      render();
      input.focus();
    }
  }

  async function send(text) {
    const trimmed = String(text || "").trim();
    if (!trimmed || loading) return;
    messages.push({ role: "user", content: trimmed });
    input.value = "";
    loading = true;
    sendBtn.disabled = true;
    save();
    render();

    try {
      const res = await fetch("/api/cosmobot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: messages.slice(-8).map((m) => ({ role: m.role, content: m.content }))
        })
      });
      const data = await res.json().catch(() => ({}));
      messages.push({
        role: "assistant",
        content: res.ok
          ? data.reply || "Signal received, but the reply was empty."
          : data.error || "Oops! Cosmic signal dropped. Try again in a moment. 🌌",
        apod: res.ok ? data.apod || null : null
      });
    } catch {
      messages.push({
        role: "assistant",
        content: "Couldn't reach CosmoBot right now. Check your connection and try again! 🚀"
      });
    } finally {
      loading = false;
      sendBtn.disabled = false;
      save();
      render();
    }
  }

  CHIPS.forEach((label) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "cb-chip";
    b.textContent = label;
    b.onclick = () => send(label);
    chipsEl.appendChild(b);
  });

  fab.onclick = () => setOpen(!open);
  document.getElementById("cb-close").onclick = () => setOpen(false);
  document.getElementById("cb-clear").onclick = () => {
    messages = [WELCOME];
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    render();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    send(input.value);
  };
})();
