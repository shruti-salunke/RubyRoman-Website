(() => {
  const form = document.querySelector("#rr-contact-form");
  if (!form) return;

  const status = document.querySelector("#contact-form-status");
  const submitButton = form.querySelector("[type='submit']");
  const submitLabel = submitButton.innerHTML;
  const accessKeyField = form.querySelector("[name='access_key']");
  const accessKeyPlaceholder = "YOUR_WEB3FORMS_ACCESS_KEY";
  const serviceSelect = form.querySelector("#contact-service");
  const serviceFromLink = new URLSearchParams(window.location.search).get("service");
  const serviceOptions = {
    "elevator": "Elevator solutions and consultancy",
    "audit": "Elevator inspection or third-party audit",
    "solar": "Rooftop solar EPC",
    "fire-safety": "Fire and safety solutions",
    "components": "Elevator or fire-safety components"
  };

  if (serviceFromLink && serviceOptions[serviceFromLink] && serviceSelect) {
    serviceSelect.value = serviceOptions[serviceFromLink];
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    status.textContent = "";

    if (!form.reportValidity()) return;

    const accessKey = accessKeyField?.value.trim();
    if (!accessKey || accessKey === accessKeyPlaceholder) {
      status.textContent = "The enquiry form is not connected yet. Please call or WhatsApp us while we finish setting it up.";
      return;
    }

    submitButton.disabled = true;
    submitButton.setAttribute("aria-busy", "true");
    submitButton.textContent = "Sending…";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "The enquiry could not be sent.");
      }

      form.reset();
      status.textContent = "Thank you. Your enquiry has been sent to Ruby Roman Services LLP.";
    } catch (error) {
      status.textContent = "We couldn’t send your enquiry just now. Please call +91 99229 39275 or +91 78757 59275, or try again shortly.";
    } finally {
      submitButton.disabled = false;
      submitButton.removeAttribute("aria-busy");
      submitButton.innerHTML = submitLabel;
    }
  });
})();
