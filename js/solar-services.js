
/* ==========================================
   RUBYROMAN — SOLAR SERVICES
   Gallery Lightbox
========================================== */

document.addEventListener("DOMContentLoaded", function () {
    const galleryCards = document.querySelectorAll(
        ".rr-solar .solar-gallery-card"
    );

    const lightbox = document.querySelector(
        ".rr-solar .solar-lightbox"
    );

    if (!lightbox || galleryCards.length === 0) {
        return;
    }

    const lightboxImage = lightbox.querySelector(
        ".solar-lightbox__image"
    );

    const closeButton = lightbox.querySelector(
        ".solar-lightbox__close"
    );

    const backdrop = lightbox.querySelector(
        ".solar-lightbox__backdrop"
    );

    if (!lightboxImage || !closeButton || !backdrop) {
        return;
    }

    let previousFocus = null;

    function openLightbox(card) {
        const image = card.querySelector("img");

        if (!image) return;

        previousFocus = card;

        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt || "Solar project image";

        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";
        closeButton.focus();
    }

    function closeLightbox() {
        if (!lightbox.classList.contains("is-open")) {
            return;
        }

        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        lightboxImage.removeAttribute("src");

        if (previousFocus) {
            previousFocus.focus();
            previousFocus = null;
        }
    }

    galleryCards.forEach(function (card) {
        card.addEventListener("click", function () {
            openLightbox(card);
        });
    });

    closeButton.addEventListener("click", closeLightbox);
    backdrop.addEventListener("click", closeLightbox);

    document.addEventListener("keydown", function (event) {
        if (
            event.key === "Escape" &&
            lightbox.classList.contains("is-open")
        ) {
            closeLightbox();
        }
    });
});
