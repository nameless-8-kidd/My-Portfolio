/* =========================================================
   PORTFOLIO THEME CONTROLLER
   One saved palette is shared by the homepage and every
   project case-study page through the portfolioTheme key.
   ========================================================= */
(() => {
  "use strict";
  const KEY = "portfolioTheme";
  const PALETTES = [
    { background: "#274245", surface: "#1E3436", accent: "#DFD6AE", text: "#F5F1E5", muted: "#B9C3B8", border: "#526C68" },
    { background: "#46352D", surface: "#352720", accent: "#D7A86E", text: "#FFF1DD", muted: "#D0BDA9", border: "#80644F" },
    { background: "#293C32", surface: "#1D2D25", accent: "#B8C9A5", text: "#F0F1DF", muted: "#B5C1B0", border: "#536C59" },
    { background: "#29334A", surface: "#1D2538", accent: "#D6C28A", text: "#F5F0DF", muted: "#BAC3D3", border: "#53617B" }
  ];
  const MAP = { background: "--theme-bg", surface: "--theme-surface", accent: "--theme-accent", text: "--theme-text", muted: "--theme-muted", border: "--theme-border" };
  const valid = p => !!p && Object.keys(MAP).every(k => typeof p[k] === "string" && /^#[\da-f]{6}$/i.test(p[k]));

  function readSaved() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved && valid(saved.palette)) return { index: Number.isInteger(saved.index) && saved.index >= 0 && saved.index < PALETTES.length ? saved.index : -1, palette: saved.palette };
    } catch (_) { /* Storage may be blocked or contain invalid JSON. */ }
    return { index: 0, palette: PALETTES[0] };
  }

  function apply(palette, index, persist) {
    if (!valid(palette)) return;
    Object.entries(MAP).forEach(([key, cssName]) => document.documentElement.style.setProperty(cssName, palette[key]));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", palette.background);
    document.querySelectorAll("[data-site-theme]").forEach(button => {
      const selected = Number(button.dataset.siteTheme) === index;
      button.setAttribute("aria-pressed", String(selected));
      if (selected) button.setAttribute("data-selected", "true");
      else button.removeAttribute("data-selected");
    });
    if (persist) {
      try { localStorage.setItem(KEY, JSON.stringify({ index, palette })); }
      catch (_) { /* Theme still applies for this page session. */ }
    }
  }

  const initial = readSaved();
  apply(initial.palette, initial.index, false);

  document.querySelectorAll("[data-site-theme]").forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.siteTheme);
      if (!Number.isInteger(index) || !PALETTES[index]) return;
      apply(PALETTES[index], index, true);
      const picker = button.closest("details");
      if (picker) picker.open = false;
    });
  });

  // Keep other open portfolio tabs in sync when the saved palette changes.
  window.addEventListener("storage", event => {
    if (event.key !== KEY) return;
    const updated = readSaved();
    apply(updated.palette, updated.index, false);
  });
})();
