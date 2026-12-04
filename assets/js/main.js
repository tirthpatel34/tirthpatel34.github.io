(function () {
  const root = document.documentElement;
  const KEY = "site-theme-v2";

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } };
  const save = (s) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const state = load();

  // Light (white) is the default; dark only when the visitor toggles it
  // ---- Dark mode toggle ----
  document.getElementById("mode-toggle").addEventListener("click", () => {
    const next = root.dataset.mode === "dark" ? "light" : "dark";
    root.dataset.mode = next;
    state.mode = next;
    save(state);
  });

  // ---- Theme lab (fonts + palettes) ----
  const labBtn = document.querySelector(".lab-toggle");
  const panel = document.querySelector(".lab-panel");
  if (labBtn && panel) {
    labBtn.addEventListener("click", () => {
      panel.hidden = !panel.hidden;
      labBtn.setAttribute("aria-expanded", String(!panel.hidden));
    });

    const syncPressed = () => {
      document.querySelectorAll(".lab-options").forEach((group) => {
        const key = group.dataset.key;
        group.querySelectorAll("button").forEach((b) => {
          b.setAttribute("aria-pressed", String(b.dataset.value === root.dataset[key]));
        });
      });
    };

    document.querySelectorAll(".lab-options").forEach((group) => {
      group.addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;
        root.dataset[group.dataset.key] = btn.dataset.value;
        state[group.dataset.key] = btn.dataset.value;
        save(state);
        syncPressed();
      });
    });
    syncPressed();
  }

  // ---- Mobile menu ----
  const menuBtn = document.querySelector(".menu-btn");
  const links = document.querySelector(".links");
  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => links.classList.remove("open"))
  );

  // ---- Tabs: show one page at a time, driven by the URL hash ----
  const navLinks = [...links.querySelectorAll('a[href^="#"]')];
  const tabNames = navLinks.map((a) => a.getAttribute("href").slice(1));
  const panels = [...document.querySelectorAll("[data-tab]")];
  const showTab = (scroll) => {
    let tab = location.hash.slice(1);
    if (!tabNames.includes(tab)) tab = "about";
    panels.forEach((p) => { p.hidden = p.dataset.tab !== tab; });
    navLinks.forEach((a) => {
      const on = a.getAttribute("href") === "#" + tab;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = tab === "about" ? "Tirth Patel" : "Tirth Patel · " + tab[0].toUpperCase() + tab.slice(1);
    if (scroll) window.scrollTo({ top: 0, behavior: "instant" });
  };
  window.addEventListener("hashchange", () => showTab(true));
  showTab(false);
  if (location.hash) window.scrollTo({ top: 0, behavior: "instant" });

  // ---- Footer year ----
  document.getElementById("year").textContent = new Date().getFullYear();
})();
