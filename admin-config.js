/**
 * Cosmo Explorer Admin — Runtime Public Configuration Loader
 * Loads safe public env vars from Vercel /api/env (never contains secrets).
 */
window.COSMO_ADMIN_CONFIG = {
  SUPABASE_URL: "",
  SUPABASE_ANON_KEY: "",
  ADMIN_EMAIL: "",
  PUBLIC_SITE_URL: "https://cosmoexplorer.com",
  STORAGE_BUCKET: "cosmo-media",
  loaded: false
};

window.loadCosmoAdminConfig = async function loadCosmoAdminConfig() {
  if (window.COSMO_ADMIN_CONFIG.loaded) return window.COSMO_ADMIN_CONFIG;

  try {
    const res = await fetch("/api/env?_t=" + Date.now(), { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      window.COSMO_ADMIN_CONFIG = {
        SUPABASE_URL: (data.SUPABASE_URL || "").trim().replace(/\/+$/, ""),
        SUPABASE_ANON_KEY: (data.SUPABASE_ANON_KEY || "").trim(),
        ADMIN_EMAIL: (data.ADMIN_EMAIL || "").trim().toLowerCase(),
        PUBLIC_SITE_URL: (data.PUBLIC_SITE_URL || "https://cosmoexplorer.com").trim().replace(/\/+$/, ""),
        STORAGE_BUCKET: (data.STORAGE_BUCKET || "cosmo-media").trim(),
        loaded: true
      };
      return window.COSMO_ADMIN_CONFIG;
    }
  } catch {
    // Running locally without Vercel /api/env serverless runtime
  }

  // Optional local-dev override saved in browser localStorage (never commit secrets)
  try {
    const localRaw = localStorage.getItem("cosmo_admin_local_cfg");
    if (localRaw) {
      const localCfg = JSON.parse(localRaw);
      window.COSMO_ADMIN_CONFIG = {
        SUPABASE_URL: (localCfg.SUPABASE_URL || "").trim().replace(/\/+$/, ""),
        SUPABASE_ANON_KEY: (localCfg.SUPABASE_ANON_KEY || "").trim(),
        ADMIN_EMAIL: (localCfg.ADMIN_EMAIL || "").trim().toLowerCase(),
        PUBLIC_SITE_URL: (localCfg.PUBLIC_SITE_URL || "https://cosmoexplorer.com").trim().replace(/\/+$/, ""),
        STORAGE_BUCKET: (localCfg.STORAGE_BUCKET || "cosmo-media").trim(),
        loaded: true
      };
      return window.COSMO_ADMIN_CONFIG;
    }
  } catch {
    // Ignore storage read errors
  }

  window.COSMO_ADMIN_CONFIG.loaded = true;
  return window.COSMO_ADMIN_CONFIG;
};
