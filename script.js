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






// Automatically open the invitation after 5 seconds
setTimeout(() => {
  if (
    welcomeScreen &&
    !welcomeScreen.classList.contains("hide")
  ) {
    openInvitation.click();
  }
}, 6000);







// ==================================
// AKSHATA SHOWER — FIRST PAGE ONLY
// ==================================

const akshataContainer = document.getElementById("akshataContainer");

if (
  akshataContainer &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const grainCount = window.innerWidth < 600 ? 22 : 36;

  for (let i = 0; i < grainCount; i++) {
    const grain = document.createElement("span");

    grain.className = "akshata-grain";
    grain.style.left = Math.random() * 100 + "%";
    grain.style.animationDuration =
      (8 + Math.random() * 8) + "s";
    grain.style.animationDelay =
      (Math.random() * 12) + "s";

    akshataContainer.appendChild(grain);
  }
}

function stopAkshataShower() {
  if (akshataContainer) {
    akshataContainer.remove();
  }
}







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
const weddingDate = new Date("2027-01-27T09:56:00+05:30").getTime();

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













function startScrollHint() {
  const sections = Array.from(
    document.querySelectorAll(
      "#date, #venue, #family, #invitation, #countdown, .footer"
    )
  );

  if (
    sections.length === 0 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const root = document.documentElement;
  const oldScrollBehavior = root.style.scrollBehavior;

  let animationFrame = null;
  let pauseTimer = null;
  let resumeTimer = null;
  let sectionIndex = 0;
  let lastTime = null;
  let stopped = false;
  let waitingForUser = false;

  const speed = 35; // pixels per second
  const readingPause = 8000; // 10 seconds at each section
  const userIdleTime = 5000; // resume 8 seconds after user stops

  root.style.scrollBehavior = "auto";

  function stopAnimation() {
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }
    lastTime = null;
  }

  function findNextSection() {
    const currentPosition = window.scrollY;

    sectionIndex = sections.findIndex(section => {
      const sectionTop =
        section.getBoundingClientRect().top + window.scrollY;

      return sectionTop > currentPosition + 80;
    });

    if (sectionIndex === -1) {
      finishScrolling();
      return false;
    }

    return true;
  }

  function finishScrolling() {
    stopped = true;
    stopAnimation();

    clearTimeout(pauseTimer);
    clearTimeout(resumeTimer);

    root.style.scrollBehavior = oldScrollBehavior;

    window.removeEventListener("wheel", handleUserScroll);
    window.removeEventListener("touchstart", handleUserScroll);
    window.removeEventListener("keydown", handleUserScroll);
  }

  function pauseForReading() {
    stopAnimation();

    clearTimeout(pauseTimer);

    pauseTimer = setTimeout(() => {
      if (!stopped && !waitingForUser) {
        sectionIndex++;
        startAutomaticScroll();
      }
    }, readingPause);
  }

  function animateScroll(timestamp) {
    if (stopped || waitingForUser) return;

    if (lastTime === null) {
      lastTime = timestamp;
    }

    const elapsed = Math.min((timestamp - lastTime) / 1000, 0.05);
    lastTime = timestamp;

    const nextSection = sections[sectionIndex];

    if (!nextSection) {
      finishScrolling();
      return;
    }

    const targetPosition =
      nextSection.getBoundingClientRect().top + window.scrollY;

    const remaining = targetPosition - window.scrollY;

    if (remaining <= 2) {
      window.scrollTo(0, targetPosition);
      pauseForReading();
      return;
    }

    const movement = Math.min(remaining, speed * elapsed);

    window.scrollTo(0, window.scrollY + movement);

    animationFrame = requestAnimationFrame(animateScroll);
  }

  function startAutomaticScroll() {
    if (stopped || waitingForUser || document.hidden) return;

    if (!sections[sectionIndex] && !findNextSection()) {
      return;
    }

    stopAnimation();
    animationFrame = requestAnimationFrame(animateScroll);
  }

  function handleUserScroll() {
    if (stopped) return;

    waitingForUser = true;

    stopAnimation();
    clearTimeout(pauseTimer);
    clearTimeout(resumeTimer);

    resumeTimer = setTimeout(() => {
      if (stopped) return;

      waitingForUser = false;

      if (findNextSection()) {
        startAutomaticScroll();
      }
    }, userIdleTime);
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      stopAnimation();
      return;
    }

    lastTime = null;

    if (!stopped && !waitingForUser) {
      startAutomaticScroll();
    }
  }

  document.addEventListener(
    "visibilitychange",
    handleVisibilityChange
  );

  window.addEventListener("wheel", handleUserScroll, {
    passive: true
  });

  window.addEventListener("touchstart", handleUserScroll, {
    passive: true
  });

  window.addEventListener("keydown", handleUserScroll);

  // Start automatic scrolling 5 seconds after opening
  setTimeout(() => {
    if (!stopped) {
      findNextSection();
      startAutomaticScroll();
    }
  }, 5000);
}
















// ==========================================
// FIRST SCREEN: ENVELOPE TO EXISTING INVITATION
// =======
/* ==========================================
   ENVELOPE OPENING - SHOW EXISTING WELCOME
========================================== */

const envelopeScreen = document.getElementById("envelopeScreen");
const luxuryEnvelope = document.getElementById("luxuryEnvelope");

if (envelopeScreen && luxuryEnvelope) {

  luxuryEnvelope.addEventListener("click", function () {

    if (luxuryEnvelope.classList.contains("opening")) {
      return;
    }

    luxuryEnvelope.classList.add("opening");
    stopAkshataShower();

    // Fade away after the flap opens
    setTimeout(function () {
      envelopeScreen.classList.add("envelope-hidden");
    }, 1150);

    // Reveal the existing welcome screen
    setTimeout(function () {
      envelopeScreen.style.display = "none";

      // Automatically open invitation 6 seconds after welcome appears
      setTimeout(() => {
        if (
          welcomeScreen &&
          !welcomeScreen.classList.contains("hide")
        ) {
          openInvitation.click();
        }
      }, 6000);

    }, 2100);

  });

}
