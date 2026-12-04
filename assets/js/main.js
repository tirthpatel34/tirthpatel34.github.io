(function () {
  const root = document.documentElement;
  const KEY = "site-theme";

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; } };
  const save = (s) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const state = load();

  // Default to the OS dark/light preference if the visitor hasn't chosen
  if (!state.mode && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.dataset.mode = "dark";
  }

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

  // ---- Highlight current section in nav ----
  const navLinks = [...links.querySelectorAll('a[href^="#"]')];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sections.forEach((s) => obs.observe(s));

  // ---- Footer year ----
  document.getElementById("year").textContent = new Date().getFullYear();
})();
