// Elements
const welcomeScreen = document.getElementById("welcomeScreen");
const openInvitation = document.getElementById("openInvitation");

const weddingMusic = document.getElementById("weddingMusic");
const musicButton = document.getElementById("musicButton");

const backToTop = document.getElementById("backToTop");

document.documentElement.classList.add("welcome-active");
document.body.classList.add("welcome-active");

// Open invitation
openInvitation.addEventListener("click", async () => {

  document.documentElement.classList.remove("welcome-active");
document.body.classList.remove("welcome-active");

  welcomeScreen.classList.add("hide");
  startScrollHint();

  // Start music after the guest clicks
  try {
    await weddingMusic.play();
    musicButton.classList.add("playing");
    musicButton.setAttribute("aria-label", "Pause music");
  } catch (error) {
    console.log("Music could not start automatically.");
  }

});


// Music play / pause button
musicButton.addEventListener("click", async () => {

  if (weddingMusic.paused) {

    try {
      await weddingMusic.play();
      musicButton.classList.add("playing");
      musicButton.setAttribute("aria-label", "Pause music");
    } catch (error) {
      console.log("Unable to play music.");
    }

  } else {

    weddingMusic.pause();
    musicButton.classList.remove("playing");
    musicButton.setAttribute("aria-label", "Play music");

  }

});


// Wedding countdown
const weddingDate = new Date("2027-01-27T00:00:00+05:30").getTime();

function updateCountdown() {

  const now = new Date().getTime();
  const difference = weddingDate - now;

  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");
  const messageElement = document.getElementById("countdownMessage");

  if (difference <= 0) {

    daysElement.textContent = "000";
    hoursElement.textContent = "00";
    minutesElement.textContent = "00";
    secondsElement.textContent = "00";

    messageElement.textContent = "Today is the beginning of forever!";

    return;
  }

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

  daysElement.textContent = String(days).padStart(3, "0");
  hoursElement.textContent = String(hours).padStart(2, "0");
  minutesElement.textContent = String(minutes).padStart(2, "0");
  secondsElement.textContent = String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


// Back to top button
window.addEventListener("scroll", () => {

  if (window.scrollY > 450) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }

});

backToTop.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});







// ==================================
// FLOATING FLOWER PETAL SHOWER
// ==================================

const petalContainer = document.getElementById("petalContainer");

if (
  petalContainer &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {

  const petalCount = window.innerWidth < 600 ? 15 : 28;

  for (let i = 0; i < petalCount; i++) {

    const petal = document.createElement("span");

    petal.classList.add("petal");

    petal.style.left = Math.random() * 100 + "%";

    petal.style.width = (10 + Math.random() * 9) + "px";
    petal.style.height = (14 + Math.random() * 12) + "px";

    petal.style.animationDuration =
      (7 + Math.random() * 8) + "s";

    petal.style.animationDelay =
      (Math.random() * 12) + "s";

    petalContainer.appendChild(petal);

  }

}




/* ==================================
   WEDDING WEBSITE SCROLL ANIMATION
================================== */

const sectionsToReveal = document.querySelectorAll(
  ".section, .footer"
);

// Prepare sections for animation
sectionsToReveal.forEach((section) => {
  section.classList.add("scroll-reveal");
});

// Reveal sections when they enter the screen
if ("IntersectionObserver" in window) {

  const scrollObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("revealed");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  sectionsToReveal.forEach((section) => {
    scrollObserver.observe(section);
  });

} else {

  // Fallback for older browsers
  sectionsToReveal.forEach((section) => {
    section.classList.add("revealed");
  });

}



// Very gentle automatic scroll hint
// Gentle scroll hint after opening invitation
function startScrollHint() {
  let userScrolled = false;

  const stopAutoScroll = () => {
    userScrolled = true;
  };

  window.addEventListener("wheel", stopAutoScroll, { once: true });
  window.addEventListener("touchmove", stopAutoScroll, { once: true });

  setTimeout(() => {
    if (!userScrolled && window.scrollY < 5) {
      const start = window.scrollY;
      const distance = 50;
      const duration = 3500;
      const startTime = performance.now();

      function gentleScroll(currentTime) {
        if (userScrolled) return;

        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const ease = progress * progress * (3 - 2 * progress);

        window.scrollTo(0, start + distance * ease);

        if (progress < 1) {
          requestAnimationFrame(gentleScroll);
        }
      }

      requestAnimationFrame(gentleScroll);
    }
  }, 5500);
}













// ==========================================
// FIRST SCREEN: ENVELOPE TO EXISTING INVITATION
// ==========================================

const envelopeScreen = document.getElementById("envelopeScreen");
const luxuryEnvelope = document.getElementById("luxuryEnvelope");

if (envelopeScreen && luxuryEnvelope) {

  // Clicking anywhere on the envelope
  // reveals your EXISTING welcome screen.

  luxuryEnvelope.addEventListener("click", function() {

    envelopeScreen.classList.add("envelope-hidden");

    // Remove the first screen after its fade-out.
    setTimeout(function() {

      envelopeScreen.style.display = "none";

    }, 950);

  });

}




if (envelopeScreen && luxuryEnvelope) {
  luxuryEnvelope.addEventListener("click", function () {
    if (luxuryEnvelope.classList.contains("opening")) return;

    luxuryEnvelope.classList.add("opening");

    setTimeout(function () {
      envelopeScreen.classList.add("envelope-hidden");
    }, 1100);

    setTimeout(function () {
      envelopeScreen.style.display = "none";
    }, 2100);
  });
}