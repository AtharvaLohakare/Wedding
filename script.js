// Elements
const welcomeScreen = document.getElementById("welcomeScreen");
const openInvitation = document.getElementById("openInvitation");

const weddingMusic = document.getElementById("weddingMusic");
const musicButton = document.getElementById("musicButton");

const backToTop = document.getElementById("backToTop");


// Open invitation and automatically scroll after 3 seconds
openInvitation.addEventListener("click", async () => {

  welcomeScreen.classList.add("hide");

  // Start music after the guest clicks
  try {
    await weddingMusic.play();
    musicButton.classList.add("playing");
    musicButton.setAttribute("aria-label", "Pause music");
  } catch (error) {
    console.log("Music could not start automatically.");
  }

  // Wait 3 seconds, then smoothly scroll to invitation
  setTimeout(() => {

    document.getElementById("invitation").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }, 3000);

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



