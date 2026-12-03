
/* =========================================
   BIRTHDAY WONDERLAND
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const envelopeButton = document.getElementById("envelope-button");
  const beginButton = document.getElementById("begin-button");
  const continueButton = document.getElementById("continue-button");
  const turnPageButton = document.getElementById("turn-page-button");

  const welcomeSection = document.getElementById("welcome");
  const birthdaySection = document.getElementById("birthday-message");
  const chapterSection = document.getElementById("chapter-one");

  const welcomeMessage = document.getElementById("welcome-message");

  // Open the envelope
  if (envelopeButton) {
    envelopeButton.addEventListener("click", () => {
      envelopeButton.classList.add("opened");

      if (welcomeMessage) {
        welcomeMessage.textContent =
          "Your little surprise is ready! ♡";
      }

      if (beginButton) {
        beginButton.hidden = false;
      }

      envelopeButton.disabled = true;
      envelopeButton.setAttribute("aria-label", "Envelope opened");
    });
  }

  // Begin the birthday surprise
  if (beginButton) {
    beginButton.addEventListener("click", () => {
      if (welcomeSection) {
        welcomeSection.hidden = true;
      }

      if (birthdaySection) {
        birthdaySection.hidden = false;
        birthdaySection.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  }

  // Continue to Chapter One
  if (continueButton) {
    continueButton.addEventListener("click", () => {
      if (birthdaySection) {
        birthdaySection.hidden = true;
      }

      if (chapterSection) {
        chapterSection.hidden = false;
        chapterSection.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  }

  // Open the separate birthday letter page
  if (turnPageButton) {
    turnPageButton.addEventListener("click", () => {
      window.location.href = "letter.html";
    });
  }
});
