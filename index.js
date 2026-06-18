// 1. Map keys to sound file paths
const soundMap = {
  w: "./sounds/crash.mp3",
  a: "./sounds/kick-bass.mp3",
  s: "./sounds/snare.mp3",
  d: "./sounds/tom-1.mp3",
  j: "./sounds/tom-2.mp3",
  k: "./sounds/tom-3.mp3",
  l: "./sounds/tom-4.mp3",
};

// 2. A single function to handle playing
function playSound(key) {
  if (soundMap[key]) {
    new Audio(soundMap[key]).play();
  } else {
    console.log(key);
  }
  playAnimations(key);
}

function playAnimations(key) {
  document.querySelector("." + key).classList.add("pressed");
  setTimeout(function () {
    document.querySelector("." + key).classList.remove("pressed");
  }, 200);
}

// 3. Add Event Listeners
// For Buttons (Clicks)
document.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", function () {
    playSound(this.innerHTML);
  });
});

// For Keyboard (Presses)
document.addEventListener("keydown", (e) => playSound(e.key));
