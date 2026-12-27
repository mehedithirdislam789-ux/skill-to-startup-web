
"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  function closeMenu() {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.matchMedia("(min-width: 761px)").addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });
}

const yearElement = document.querySelector("#year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

// ==========================================
// STAGE 6 — CONTACT FORM
// ==========================================

(() => {
  "use strict";

  const contactForm = document.querySelector("#contact-form");
  const contactStatus = document.querySelector("#contact-status");

  // Only run this feature on the Contact page.
  if (!contactForm) return;

  const recipient = "mehedithirdislam789@gmail.com";

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Run browser validation before preparing the email.
    if (!contactForm.reportValidity()) {
      return;
    }

    const name = document.querySelector("#contact-name").value.trim();
    const email = document.querySelector("#contact-email").value.trim();
    const phone = document.querySelector("#contact-phone").value.trim();
    const subject = document.querySelector("#contact-subject").value.trim();
    const message = document.querySelector("#contact-message").value.trim();

    // Check trimmed text, not only whitespace.
    if (
      name.length < 2 ||
      subject.length === 0 ||
      message.length < 10
    ) {
      if (contactStatus) {
        contactStatus.textContent =
          "Please enter a valid name, subject and message.";
      }
      return;
    }

    const emailSubject = `Skill to Startup Contact: ${subject}`;

    const emailBody = [
      "Skill to Startup — Contact Form",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Subject: ${subject}`,
      "",
      "Message:",
      message,
      "",
      "This email was prepared using the Skill to Startup website."
    ].join("\n");

    const mailtoLink =
      `mailto:${recipient}` +
      `?subject=${encodeURIComponent(emailSubject)}` +
      `&body=${encodeURIComponent(emailBody)}`;

    if (contactStatus) {
      contactStatus.textContent =
        "Your email application should open with the prepared message. " +
        "Please review and send it there. " +
        "If nothing opens, use the direct email link on this page.";
    }

    // Request the visitor's configured email application.
    window.location.href = mailtoLink;
  });
})();
