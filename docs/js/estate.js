/* =============================================================
   estate.js — Integration Portfolio. Renders the deal timeline, public
   headline stats and the brand wall from data.estate (intro, summary,
   transitions, brands) in resume-data.json.

   Publicly announced deals only. A deal that has not closed is marked
   "announced" and is never counted as integrated.
   ============================================================= */

(function () {
  const esc = (t) => String(t == null ? "" : t)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  document.addEventListener("resume:ready", (ev) => {
    const estate = ev.detail.estate;
    if (!estate) return;

    const intro = document.getElementById("estate-intro");
    if (intro) intro.textContent = estate.intro;

    // Deal timeline: one node per seller or acquired company, oldest first.
    const line = document.getElementById("estate-transitions");
    if (line && estate.transitions) {
      line.innerHTML = estate.transitions.map((t) => `
        <li class="deal ${esc(t.statusKind)}">
          <span class="d-year">${esc(t.year)}</span>
          <span class="d-name">${esc(t.partner)}</span>
          <span class="d-text">${esc(t.text)}</span>
          <span class="pill ${esc(t.statusKind)}">${esc(t.status)}</span>
        </li>`).join("");
    }

    const sum = document.getElementById("estate-summary");
    if (sum && estate.summary) {
      sum.innerHTML = estate.summary.map((s) => `
        <div class="es-chip"><span class="es-val">${esc(s.value)}</span><span class="es-lbl">${esc(s.label)}</span></div>`).join("");
    }

    // Brand wall: uniform logo tiles; brands without press-kit art (or with a
    // logo that fails to load) fall back to a text tile.
    const wall = document.getElementById("brand-wall");
    if (wall && estate.brands) {
      wall.innerHTML = estate.brands.map((b) => `
        <div class="brand-tile${b.knockout ? " is-knockout" : ""}${b.logo ? "" : " logo-missing"}" role="listitem" title="${esc(b.name)}">
          ${b.logo ? `<img src="${esc(b.logo)}" alt="${esc(b.name)}" loading="lazy" decoding="async">` : ""}
          <span class="bt-name">${esc(b.name)}</span>
        </div>`).join("");
      wall.querySelectorAll("img").forEach((img) => {
        img.addEventListener("error", () => { img.closest(".brand-tile").classList.add("logo-missing"); img.remove(); });
      });
    }
  });
})();
