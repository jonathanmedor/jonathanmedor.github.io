/* ==========================================================================
   Jonathan Médor — Interactive Motion & UI Controller (Zero-Dependency)
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Theme Toggle (Light Default, System Dark Auto-Detect + LocalStorage Persistence) */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const systemDarkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  const getSavedTheme = () => {
    try {
      const saved = localStorage.getItem("jm-theme");
      return saved === "light" || saved === "dark" ? saved : null;
    } catch {
      return null;
    }
  };

  const savedTheme = getSavedTheme();
  if (savedTheme) {
    htmlEl.setAttribute("data-theme", savedTheme);
  } else if (systemDarkQuery && systemDarkQuery.matches) {
    htmlEl.setAttribute("data-theme", "dark");
  }

  if (systemDarkQuery && systemDarkQuery.addEventListener) {
    systemDarkQuery.addEventListener("change", (e) => {
      if (!getSavedTheme()) {
        htmlEl.setAttribute("data-theme", e.matches ? "dark" : "light");
      }
    });
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "light" ? "dark" : "light";
      htmlEl.setAttribute("data-theme", next);
      try {
        localStorage.setItem("jm-theme", next);
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
    });
  }

  /* 2. Mobile Navigation Drawer */
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      mobileNav.classList.remove("open");
      mobileNav.setAttribute("aria-hidden", "true");
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      mobileNav.setAttribute("aria-hidden", String(!isOpen));
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  /* 3. Scroll Reveal (Compositor-Only Opacity + Transform) */
  const revealEls = document.querySelectorAll(".reveal");
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -34px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* 4. Lightweight 3D Tilt Parallax on Hero Portrait Frame (rAF-throttled) */
  const portraitFrame = document.getElementById("portraitFrame");

  if (!prefersReducedMotion && portraitFrame) {
    let rect = null;
    let rafId = null;

    portraitFrame.addEventListener("pointerenter", () => {
      rect = portraitFrame.getBoundingClientRect();
    });

    portraitFrame.addEventListener("pointermove", (e) => {
      if (!rect || rafId) return;
      const clientX = e.clientX;
      const clientY = e.clientY;
      rafId = requestAnimationFrame(() => {
        const x = (clientX - rect.left) / rect.width - 0.5;
        const y = (clientY - rect.top) / rect.height - 0.5;
        portraitFrame.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
        rafId = null;
      });
    });

    portraitFrame.addEventListener("pointerleave", () => {
      rect = null;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      portraitFrame.style.transform = "";
    });
  }

  /* 5. Project Filter Tabs with Subtle Opacity Transition */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectsGrid = document.getElementById("projectsGrid");
  const projectCards = document.querySelectorAll(".project-card");

  if (filterBtns.length && projectsGrid) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;

        filterBtns.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });

        projectsGrid.classList.add("filtering");

        window.setTimeout(() => {
          projectCards.forEach((card) => {
            const match = filter === "all" || card.dataset.category === filter;
            card.classList.toggle("is-hidden", !match);
          });
          projectsGrid.classList.remove("filtering");
        }, prefersReducedMotion ? 0 : 140);
      });
    });
  }

  /* 6. Active Nav Link Highlight on Scroll */
  const navLinks = document.querySelectorAll(".site-nav a");
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }
})();
