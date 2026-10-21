
/* RubyRoman Solar Services - JavaScript */

document.addEventListener("DOMContentLoaded", function () {

    // 1. Solar gallery image popup
    const galleryButtons = document.querySelectorAll(
        "[data-lightbox-src]"
    );

    const lightbox = document.createElement("div");
    lightbox.className = "solar-lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.hidden = true;

    lightbox.innerHTML = `
        <button class="solar-lightbox__close"
                type="button"
                aria-label="Close image">
            &times;
        </button>
        <img class="solar-lightbox__image" alt="">
        <p class="solar-lightbox__caption"></p>
    `;

    document.body.appendChild(lightbox);

    const popupImage = lightbox.querySelector(
        ".solar-lightbox__image"
    );
    const popupCaption = lightbox.querySelector(
        ".solar-lightbox__caption"
    );
    const closeButton = lightbox.querySelector(
        ".solar-lightbox__close"
    );

    function openPopup(button) {
        const imageURL = button.dataset.lightboxSrc;

        if (!imageURL) return;

        popupImage.src = imageURL;
        popupImage.alt =
            button.dataset.lightboxAlt ||
            button.querySelector("img")?.alt ||
            "Solar energy photograph";

        popupCaption.textContent = popupImage.alt;
        lightbox.hidden = false;
        document.body.classList.add("solar-lightbox-open");
        closeButton.focus();
    }

    function closePopup() {
        lightbox.hidden = true;
        popupImage.removeAttribute("src");
        document.body.classList.remove("solar-lightbox-open");
    }

    galleryButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            openPopup(button);
        });
    });

    closeButton.addEventListener("click", closePopup);

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closePopup();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !lightbox.hidden) {
            closePopup();
        }
    });


    // 2. Smooth scrolling for solar page links
    document.querySelectorAll(
        '.rr-solar a[href^="#"]'
    ).forEach(function (link) {

        link.addEventListener("click", function (event) {
            const targetID = link.getAttribute("href");
            const target = document.querySelector(targetID);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });

    });

});
