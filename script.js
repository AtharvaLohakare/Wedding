
const music = document.getElementById("weddingMusic");
const musicButton = document.getElementById("musicButton");

const intro = document.getElementById("intro");
const openButton = document.getElementById("openInvitation");

let musicPlaying = false;
let petalsStarted = false;

// Open invitation
openButton.addEventListener("click", openInvitation);

// Music controls
musicButton.addEventListener("click", toggleMusic);


function openInvitation() {

  // Prevent repeated clicks
  if (intro.classList.contains("opening")) return;

  // Begin envelope animation
  intro.classList.add("opening");
  openButton.disabled = true;

  // Start wedding music
  startMusic();

  // Wait for envelope animation before revealing website
  setTimeout(() => {

    intro.classList.add("hide");

    // Unlock page scrolling
    document.body.classList.add("invitation-open");

    // Start floating golden petals
    if (!petalsStarted) {
      petalsStarted = true;
      createPetals();
    }

  }, 1800);

}


// Start background music
function startMusic() {
  music.volume = 0.35;

  music.play()
    .then(() => {
      musicPlaying = true;
      updateMusicButton();
    })
    .catch(() => {
      musicPlaying = false;
      updateMusicButton();
    });
}

// Play / Pause music
function toggleMusic() {

  if (musicPlaying) {
    music.pause();
    musicPlaying = false;
    updateMusicButton();
    return;
  }

  music.play()
    .then(() => {
      musicPlaying = true;
      updateMusicButton();
    })
    .catch(() => {
      alert("Please add wedding-music.mp3 to the website folder.");
    });
}

// Update music button appearance
function updateMusicButton() {

  musicButton.classList.toggle(
    "playing",
    musicPlaying
  );

  musicButton.textContent = musicPlaying ? "♫" : "♪";

  musicButton.setAttribute(
    "aria-pressed",
    String(musicPlaying)
  );

}

// Countdown to 27 January 2027
function updateCountdown() {

  // January is month 0 in JavaScript
  const weddingDate = new Date(2027, 0, 27, 0, 0, 0);

  const difference = weddingDate.getTime() - Date.now();

  if (difference <= 0) {

    ["days", "hours", "minutes", "seconds"].forEach((id) => {
      document.getElementById(id).textContent = "00";
    });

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

  document.getElementById("days").textContent =
    String(days).padStart(3, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");

}

// Run countdown immediately and update every second
updateCountdown();

setInterval(updateCountdown, 1000);


// Floating golden petals
function createPetals() {

  window.setInterval(() => {

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.textContent =
      Math.random() > 0.5 ? "✿" : "❀";

    petal.style.left =
      Math.random() * 100 + "vw";

    petal.style.fontSize =
      (12 + Math.random() * 15) + "px";

    petal.style.animationDuration =
      (7 + Math.random() * 6) + "s";

    document.body.appendChild(petal);

    window.setTimeout(() => {
      petal.remove();
    }, 14000);

  }, 650);

}
