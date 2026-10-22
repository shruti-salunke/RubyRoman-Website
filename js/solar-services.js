```javascript
document.addEventListener("DOMContentLoaded", function () {
  /* =====================================
     1. LEARN MORE — EXPAND / COLLAPSE
  ===================================== */

  const learnButtons = document.querySelectorAll(
    ".rr-solar .solar-learn"
  );

  learnButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const details = button.nextElementSibling;

      if (!details || !details.classList.contains("solar-more")) {
        return;
      }

      const isExpanded =
        button.getAttribute("aria-expanded") === "true";

      button.setAttribute("aria-expanded", String(!isExpanded));
      details.hidden = isExpanded;

      button.innerHTML = isExpanded
        ? 'Learn More <span>＋</span>'
        : 'Show Less <span>−</span>';
    });
  });


  /* =====================================
     2. CREATE IMAGE POPUP
  ===================================== */

  const lightbox = document.createElement("div");

  lightbox.className = "solar-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Enlarged solar service image");

  lightbox.innerHTML = `
    <button
      class="solar-lightbox__close"
      type="button"
      aria-label="Close image"
    >×</button>

    <img
      class="solar-lightbox__image"
      src=""
      alt="Enlarged solar service"
    >

    <p class="solar-lightbox__caption"></p>
  `;

  document.body.appendChild(lightbox);

  const popupImage = lightbox.querySelector(".solar-lightbox__image");
  const closeButton = lightbox.querySelector(".solar-lightbox__close");
  const caption = lightbox.querySelector(".solar-lightbox__caption");

  let previousButton = null;


  /* =====================================
     3. OPEN IMAGE WHEN CLICKED
  ===================================== */

  const imageButtons = document.querySelectorAll(
    ".rr-solar [data-lightbox-src]"
  );

  imageButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const imageSource = button.getAttribute("data-lightbox-src");

      if (!imageSource) {
        return;
      }

      const thumbnail = button.querySelector("img");

      previousButton = button;
      popupImage.src = imageSource;
      popupImage.alt = thumbnail
        ? thumbnail.alt
        : "Enlarged solar service image";

      caption.textContent = popupImage.alt;

      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";

      closeButton.focus();
    });
  });


  /* =====================================
     4. CLOSE IMAGE POPUP
  ===================================== */

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    popupImage.removeAttribute("src");
    document.body.style.overflow = "";

    if (previousButton) {
      previousButton.focus();
    }
  }

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (
      event.key === "Escape" &&
      lightbox.classList.contains("is-open")
    ) {
      closeLightbox();
    }
  });


  /* =====================================
     5. SMOOTH SCROLL FOR PAGE LINKS
  ===================================== */

  const pageLinks = document.querySelectorAll(
    '.rr-solar a[href^="#"]'
  );

  pageLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
});

/* Professional scroll reveal animation */
document.addEventListener("DOMContentLoaded", function () {
  const solar = document.querySelector(".rr-solar");
  if (!solar) return;

  const revealElements = solar.querySelectorAll(
    ".solar-section > .solar-container, " +
    ".solar-service-card, " +
    ".solar-why-content, " +
    ".solar-why-photo, " +
    ".solar-step, " +
    ".solar-cta-content"
  );

  revealElements.forEach(function (element) {
    element.classList.add("solar-reveal");
  });

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    revealElements.forEach(function (element) {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealElements.forEach(function (element) {
    observer.observe(element);
  });
});

