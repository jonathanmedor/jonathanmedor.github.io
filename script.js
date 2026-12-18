/* ==========================================================================
   Jonathan Médor — Interactive Motion & UI Controller (Zero-Dependency)
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Theme Toggle (Dark Default + LocalStorage Persistence) */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("jm-theme");

  if (savedTheme === "light" || savedTheme === "dark") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = htmlEl.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      htmlEl.setAttribute("data-theme", next);
      localStorage.setItem("jm-theme", next);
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

  /* 3. Scroll Reveal with Motion-Blur Ease-In */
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

  /* 4. Kinetic Octagonal Fibonacci Mechanism (Moving Parts + Scroll Velocity) */
  const kineticFrame = document.getElementById("kineticFrame");
  const rings = document.querySelectorAll("#octMechanism .ring");

  if (!prefersReducedMotion && rings.length > 0) {
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;
    let pointerX = 0;
    let pointerY = 0;
    const angles = Array.from(rings).map(() => 0);
    const speeds = Array.from(rings).map((r) => parseFloat(r.dataset.speed || "0.3"));

    window.addEventListener(
      "scroll",
      () => {
        const currentY = window.scrollY;
        const delta = Math.abs(currentY - lastScrollY);
        lastScrollY = currentY;
        scrollBoost = Math.min(scrollBoost + delta * 0.045, 5.5);
      },
      { passive: true }
    );

    if (kineticFrame) {
      kineticFrame.addEventListener("pointermove", (e) => {
        const rect = kineticFrame.getBoundingClientRect();
        pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
        pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
      });
      kineticFrame.addEventListener("pointerleave", () => {
        pointerX = 0;
        pointerY = 0;
      });
    }

    const tick = () => {
      scrollBoost *= 0.93;
      const multiplier = 1 + scrollBoost;

      if (kineticFrame) {
        kineticFrame.classList.toggle("in-motion", scrollBoost > 1.2);
      }

      rings.forEach((ring, i) => {
        angles[i] = (angles[i] + speeds[i] * 0.18 * multiplier) % 360;
        const parallaxFactor = (i + 1) * 0.22;
        const tx = (pointerX * parallaxFactor).toFixed(2);
        const ty = (pointerY * parallaxFactor).toFixed(2);
        ring.style.transform = `translate(${tx}px, ${ty}px) rotate(${angles[i].toFixed(2)}deg)`;
      });

      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }

  /* 5. Project Filter Tabs with Subtle Motion-Blur Transition */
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
