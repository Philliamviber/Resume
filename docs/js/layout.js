/* =============================================================
   layout.js — page navigation helpers.
     1. Links to a folded item (#case-…, #exp-…) open it first
     2. The nav marks the section currently on screen
   ============================================================= */

(function () {
  function openTarget() {
    const id = decodeURIComponent(location.hash.slice(1));
    const el = id && document.getElementById(id);
    if (!el || el.tagName !== "DETAILS") return;
    el.open = true;
    el.scrollIntoView({ block: "start" });
  }

  function spy() {
    if (!("IntersectionObserver" in window)) return;
    const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    const by = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const a = by.get(e.target.id);
        if (!a) return;
        if (e.isIntersecting) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-50% 0px -49.9% 0px" });
    by.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  document.addEventListener("resume:ready", () => { setTimeout(openTarget, 0); spy(); });
  window.addEventListener("hashchange", openTarget);
})();
