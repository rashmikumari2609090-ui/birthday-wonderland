
/* =========================================
   BIRTHDAY WONDERLAND
   Three-Screen Navigation
   Separate Birthday Letter Page
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // BUTTONS
  const envelopeButton = document.getElementById("envelope-button");
  const beginButton = document.getElementById("begin-button");
  const revealBirthdayButton = document.getElementById("reveal-birthday-button");
  const continueButton = document.getElementById("continue-button");

  // MAIN PAGE SECTIONS
  const welcomeSection = document.getElementById("welcome");
  const envelopeSection = document.getElementById("envelope-reveal");
  const birthdaySection = document.getElementById("birthday-message");

  // WELCOME MESSAGE
  const welcomeMessage = document.getElementById("welcome-message");

  // CHECK REQUIRED ELEMENTS
  const requiredSections = [
    welcomeSection,
    envelopeSection,
    birthdaySection
  ];

  if (requiredSections.some(section => !section)) {
    console.error("Birthday Wonderland: A required page section is missing.");
    return;
  }

  // SCREEN NAVIGATION
  function showScreen(activeScreen) {

    const screens = [
      welcomeSection,
      envelopeSection,
      birthdaySection
    ];

    screens.forEach(screen => {
      screen.hidden = screen !== activeScreen;
      screen.classList.remove("page-enter");
    });

    // Restart entrance animation
    void activeScreen.offsetWidth;
    activeScreen.classList.add("page-enter");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  // INITIAL PAGE
  showScreen(welcomeSection);

  // PAGE 1 — OPEN ENVELOPE
  if (envelopeButton) {

    envelopeButton.addEventListener("click", () => {

      if (envelopeButton.disabled) return;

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

  // PAGE 3 → SEPARATE LETTER PAGE
  if (continueButton) {

    continueButton.addEventListener("click", () => {
      window.location.href = "letter.html";
    });

  }

});
