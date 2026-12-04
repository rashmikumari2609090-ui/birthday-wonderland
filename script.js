
/* =========================================
   BIRTHDAY WONDERLAND
   Four-Screen Navigation
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const envelopeButton = document.getElementById("envelope-button");
  const beginButton = document.getElementById("begin-button");
  const revealBirthdayButton = document.getElementById("reveal-birthday-button");
  const continueButton = document.getElementById("continue-button");

  const welcomeSection = document.getElementById("welcome");
  const envelopeSection = document.getElementById("envelope-reveal");
  const birthdaySection = document.getElementById("birthday-message");
  const letterSection = document.getElementById("secret-letter");

  const welcomeMessage = document.getElementById("welcome-message");

  function showScreen(screen) {

    const screens = [
      welcomeSection,
      envelopeSection,
      birthdaySection,
      letterSection
    ];

    screens.forEach(section => {
      if (section) {
        section.hidden = section !== screen;
        section.classList.remove("page-enter");
      }
    });

    if (screen) {

      // Restart entrance animation
      void screen.offsetWidth;

      screen.classList.add("page-enter");

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    }
  }

  // PAGE 1 — OPEN ENVELOPE

  if (envelopeButton) {

    envelopeButton.addEventListener("click", () => {

      envelopeButton.classList.add("opened");
      envelopeButton.disabled = true;

      envelopeButton.setAttribute(
        "aria-label",
        "Envelope opened"
      );

      if (welcomeMessage) {
        welcomeMessage.textContent =
          "Your little surprise is ready! ♡";
      }

      if (beginButton) {
        beginButton.hidden = false;
      }

    });

  }

  // PAGE 1 → PAGE 2

  if (beginButton) {
    beginButton.addEventListener("click", () => {
      showScreen(envelopeSection);
    });
  }

  // PAGE 2 → PAGE 3

  if (revealBirthdayButton) {
    revealBirthdayButton.addEventListener("click", () => {
      showScreen(birthdaySection);
    });
  }

  // PAGE 3 → PAGE 4

  if (continueButton) {
    continueButton.addEventListener("click", () => {
      showScreen(letterSection);
    });
  }

});
