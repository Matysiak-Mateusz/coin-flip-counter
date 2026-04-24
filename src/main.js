import "./style.css";

const coin = document.querySelector(".coin");
const wrapper = document.querySelector(".coin-wrapper");
const heads = document.querySelector(".heads");
const tails = document.querySelector(".tails");

const DEPTH = 48;
const HALF = DEPTH / 2;

const pts = [
  [86, 0],
  [202, 0],
  [202, 14],
  [230, 14],
  [230, 29],
  [244, 29],
  [244, 43],
  [259, 43],
  [259, 58],
  [273, 58],
  [273, 86],
  [288, 86],
  [288, 202],
  [273, 202],
  [273, 230],
  [259, 230],
  [259, 244],
  [244, 244],
  [244, 259],
  [230, 259],
  [230, 273],
  [202, 273],
  [202, 288],
  [86, 288],
  [86, 273],
  [58, 273],
  [58, 259],
  [43, 259],
  [43, 244],
  [29, 244],
  [29, 230],
  [14, 230],
  [14, 202],
  [0, 202],
  [0, 86],
  [14, 86],
  [14, 58],
  [29, 58],
  [29, 43],
  [43, 43],
  [43, 29],
  [58, 29],
  [58, 14],
  [86, 14],
  [86, 0],
];

const edge = document.createElement("div");
edge.className = "edge";
coin.appendChild(edge);

for (let i = 0; i < pts.length - 1; i++) {
  const [x1, y1] = pts[i];
  const [x2, y2] = pts[i + 1];
  const p = document.createElement("div");

  if (y1 === y2) {
    p.className = "edge-panel edge-h";
    p.style.width = `${Math.abs(x2 - x1)}px`;
    p.style.height = `${DEPTH}px`;
    p.style.left = `${Math.min(x1, x2)}px`;
    p.style.top = `${y1}px`;
  } else {
    p.className = "edge-panel edge-v";
    p.style.width = `${DEPTH}px`;
    p.style.height = `${Math.abs(y2 - y1)}px`;
    p.style.left = `${x1}px`;
    p.style.top = `${Math.min(y1, y2)}px`;
  }

  edge.appendChild(p);
}

let totalDeg = 0;
let isAnimating = false;
let headsCount = 0;
let tailsCount = 0;

const resetBtn = document.querySelector(".reset-btn");

coin.addEventListener("click", () => {
  if (isAnimating) return;
  isAnimating = true;

  const isHeads = Math.random() < 0.5;

  const target = totalDeg + 900;

  const rounded = Math.ceil(target / 180) * 180;

  const halfTurns = rounded / 180;
  if (isHeads && halfTurns % 2 !== 0) {
    totalDeg = rounded + 180;
  } else if (!isHeads && halfTurns % 2 === 0) {
    totalDeg = rounded + 180;
  } else {
    totalDeg = rounded;
  }

  coin.style.transform = `rotate3d(1, 0, 0, ${totalDeg}deg)`;

  wrapper.classList.add("zoom");

  setTimeout(() => {
    wrapper.classList.remove("zoom");
    isAnimating = false;

    if (isHeads) {
      headsCount++;
      heads.textContent = headsCount;
    } else {
      tailsCount++;
      tails.textContent = tailsCount;
    }
  }, 3700);
});

resetBtn.addEventListener("click", () => {
  headsCount = 0;
  tailsCount = 0;
  heads.textContent = "0";
  tails.textContent = "0";
});
