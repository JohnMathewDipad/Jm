// Surprise message list
let messages = [
  "🎊 Have the BEST birthday ever! 🎊",
  "🎂 May your day be full of love and happiness! 🎂",
  "✨ You deserve all the good things in life! ✨",
  "🥳 Happy Birthday! Enjoy every moment! 🥳"
];

// Function for Surprise Button
function showSurprise() {
  let randomMessage = messages[Math.floor(Math.random() * messages.length)];
  document.getElementById("message").innerHTML = randomMessage;

  // Create confetti
  createConfetti();
}

// Confetti function
function createConfetti() {
  const confettiContainer = document.getElementById("confetti");

  for (let i = 0; i < 40; i++) {
    let confetti = document.createElement("div");
    confetti.classList.add("confetti-piece");

    // Random position
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = Math.random() * 20 + "vh";

    // Random colors
    confetti.style.backgroundColor =
      "hsl(" + Math.random() * 360 + ", 100%, 50%)";

    // Random size
    confetti.style.width = Math.random() * 10 + 5 + "px";
    confetti.style.height = Math.random() * 10 + 5 + "px";

    confettiContainer.appendChild(confetti);

    // Remove after animation
    setTimeout(() => {
      confetti.remove();
    }, 3000);
  }
}

// Make balloons move left/right randomly
const balloons = document.querySelectorAll(".balloon");

balloons.forEach(balloon => {
  setInterval(() => {
    let randomX = Math.random() * 50 - 25; // move -25px to 25px
    balloon.style.transform = `translateX(${randomX}px)`;
  }, 1000);
});
