(() => {
  const initRubyRomanComponents = () => {
    const header = document.querySelector("#rr-header");
    const menuToggle = document.querySelector(".rr-menu-toggle");
    const nav = document.querySelector("#rr-primary-nav");
    const dropdownToggle = document.querySelector(".rr-nav__dropdown-toggle");
    const dropdownGroup = dropdownToggle?.closest(".rr-nav__group");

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
