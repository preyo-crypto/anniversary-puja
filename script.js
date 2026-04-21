const openStoryBtn = document.getElementById("openStoryBtn");
const finalRevealBtn = document.getElementById("finalRevealBtn");
const finalMessage = document.getElementById("finalMessage");
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");
const hearts = document.getElementById("hearts");
const typedText = document.getElementById("typedText");

const letter =
  "Puja, since 22 April 2025, my heart has carried your name in the softest way. " +
  "You made life feel warmer, calmer, and more beautiful than before. " +
  "Thank you for your love, your patience, your smile, and your presence. " +
  "On our anniversary, I just want to say that loving you is one of the most beautiful things that has ever happened to me.";

let index = 0;

function typeLetter() {
  if (!typedText) return;

  if (index < letter.length) {
    typedText.textContent += letter.charAt(index);
    index += 1;
    setTimeout(typeLetter, 38);
  }
}

window.addEventListener("load", () => {
  typeLetter();
});

if (openStoryBtn) {
  openStoryBtn.addEventListener("click", () => {
    const sections = document.querySelectorAll(".section");
    if (sections.length > 1) {
      sections[1].scrollIntoView({ behavior: "smooth" });
    }
  });
}

if (finalRevealBtn && finalMessage) {
  finalRevealBtn.addEventListener("click", () => {
    finalMessage.classList.remove("hidden");
    finalRevealBtn.style.display = "none";
    finalMessage.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

if (musicBtn && bgMusic) {
  musicBtn.addEventListener("click", async () => {
    try {
      if (bgMusic.paused) {
        await bgMusic.play();
        musicBtn.textContent = "Pause Music";
      } else {
        bgMusic.pause();
        musicBtn.textContent = "Play Music";
      }
    } catch (error) {
      alert("Music file not found. Keep romantic-song.mp3 in the main folder.");
    }
  });
}

function createHeart() {
  if (!hearts) return;

  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 14 + 14 + "px";
  heart.style.animationDuration = Math.random() * 4 + 6 + "s";

  hearts.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

setInterval(createHeart, 650);