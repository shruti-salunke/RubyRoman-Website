(() => {
  const initRubyRomanComponents = () => {
    const header = document.querySelector("#rr-header");
    const menuToggle = document.querySelector(".rr-menu-toggle");
    const nav = document.querySelector("#rr-primary-nav");
    const dropdownToggle = document.querySelector(".rr-nav__dropdown-toggle");
    const dropdownGroup = dropdownToggle?.closest(".rr-nav__group");

    if (nav) {
      const currentPage = window.location.pathname.split("/").filter(Boolean).pop() || "index.html";
      nav.querySelectorAll("a[href]").forEach(link => {
        const linkedPage = new URL(link.href, window.location.href).pathname.split("/").filter(Boolean).pop() || "index.html";
        if (linkedPage === currentPage) link.setAttribute("aria-current", "page");
      });
      if (dropdownGroup?.querySelector('[aria-current="page"]')) {
        dropdownToggle?.classList.add("is-current");
        dropdownToggle?.setAttribute("aria-current", "page");
      }
    }

    if (header) {
      const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 32);
      updateHeader();
      window.addEventListener("scroll", updateHeader, { passive: true });
    }

    menuToggle?.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      nav?.classList.toggle("is-open", !isOpen);
    });

    dropdownToggle?.addEventListener("click", () => {
      const isOpen = dropdownToggle.getAttribute("aria-expanded") === "true";
      dropdownToggle.setAttribute("aria-expanded", String(!isOpen));
      dropdownGroup?.classList.toggle("is-open", !isOpen);
    });

    nav?.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuToggle?.setAttribute("aria-expanded", "false");
        menuToggle?.setAttribute("aria-label", "Open navigation menu");
        dropdownGroup?.classList.remove("is-open");
        dropdownToggle?.setAttribute("aria-expanded", "false");
      });
    });

    const year = document.querySelector("[data-rr-year]");
    if (year) year.textContent = String(new Date().getFullYear());

    // Gentle scroll reveals with staggered cards; content stays visible without JS.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion && "IntersectionObserver" in window) {
      const revealGroups = [
        ".rr-home-section-head",
        ".rr-home-service-card",
        ".rr-home-highlight",
        ".rr-home-faq__item",
        ".rr-home-process__step",
        ".rr-home-about__copy",
        ".rr-home-strength",
        ".rr-home-review-band__content > div",
        ".rr-home-review-band__content > a",
        ".rr-home-contact-strip__inner > div",
        ".rr-home-contact-strip__inner > a",
        ".rr-home-project-fit__card"
      ];
      const revealTargets = [...new Set(revealGroups.flatMap(selector => [...document.querySelectorAll(selector)]))];
      revealTargets.forEach((el, index) => {
        el.classList.add("rr-reveal");
        el.style.setProperty("--rr-reveal-delay", `${(index % 4) * 115}ms`);
      });
      if (revealTargets.length) {
        document.documentElement.classList.add("rr-reveal-ready");
        const observer = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
        revealTargets.forEach(el => observer.observe(el));
      }
    }
  };

  // For reusable static HTML pages, add:
  // <div data-rr-component="navbar"></div>
  // <div data-rr-component="footer"></div>
  // then include this file. Fragments are fetched from /components/.
  const loadComponents = async () => {
    const slots = document.querySelectorAll("[data-rr-component]");
    if (!slots.length) {
      initRubyRomanComponents();
      return;
    }
    await Promise.all([...slots].map(async slot => {
      const name = slot.getAttribute("data-rr-component");
      if (!["navbar", "footer"].includes(name)) return;
      try {
        const response = await fetch(`components/${name}.html`);
        if (!response.ok) throw new Error(`Could not load ${name}: ${response.status}`);
        slot.innerHTML = await response.text();
      } catch (error) {
        console.error(error);
        slot.innerHTML = `<p class="rr-component-error">Unable to load the shared ${name}. Please check the site paths.</p>`;
      }
    }));
    initRubyRomanComponents();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadComponents, { once: true });
  } else {
    loadComponents();
  }
})();

/* Reveal leadership profiles when scrolling */
document.addEventListener("DOMContentLoaded", () => {
  const founderCards = document.querySelectorAll(
    ".rr-about-page .founder-card"
  );

  if (!founderCards.length) return;

  // Keep profiles visible when reduced motion is preferred.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    founderCards.forEach((card) => card.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  founderCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 160}ms`;
    observer.observe(card);
  });
});

/* ABOUT PAGE: reveal leadership cards on scroll */
(() => {
  function initFounderReveal() {
    const cards = document.querySelectorAll(
      ".rr-about-page .founder-card"
    );

    if (!cards.length) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      cards.forEach(card => card.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: "0px 0px -30px 0px"
    });

    cards.forEach((card, index) => {
      card.style.transitionDelay = `${index * 140}ms`;
      observer.observe(card);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initFounderReveal,
      { once: true }
    );
  } else {
    initFounderReveal();
  }
})();
