const pads = [...document.querySelectorAll(".pads button")];
const visual = document.querySelector(".visual");
const sounds = pads.map((pad) => new Audio(`./sounds/${pad.dataset.sound}.mp3`));

const createBubble = (color) => {
  const bubble = document.createElement("div");
  bubble.style.backgroundColor = color;
  bubble.addEventListener("animationend", () => bubble.remove());
  visual.appendChild(bubble);
};

const playPad = (index) => {
  sounds[index].currentTime = 0;
  sounds[index].play().catch(() => {});
  createBubble(getComputedStyle(pads[index]).backgroundColor);
  pads[index].classList.add("active");
  setTimeout(() => pads[index].classList.remove("active"), 120);
};

// pointerdown reacts sooner than click; click with detail 0 is Enter or Space on a focused pad
pads.forEach((pad, index) => {
  pad.addEventListener("pointerdown", () => playPad(index));
  pad.addEventListener("click", (event) => event.detail === 0 && playPad(index));
});

window.addEventListener("keydown", (event) => {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  const index = Number(event.key) - 1;
  if (pads[index]) playPad(index);
});
