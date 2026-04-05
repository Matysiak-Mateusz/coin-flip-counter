import "./style.css";

const coin = document.querySelector(".coin");
const wrapper = document.querySelector(".coin-wrapper");

const newDiv = document.createElement("div");
newDiv.className = "edge";
coin.appendChild(newDiv);

for (let i = 0; i < 16; i++) {
  const newSegment = document.createElement("div");
  newSegment.className = "segment";
  newDiv.appendChild(newSegment);
}

let totalDeg = 0;
let isAnimating = false;

coin.addEventListener("click", () => {
  if (isAnimating) return;
  isAnimating = true;

  const isHeads = Math.random() < 0.5;

  const target = totalDeg + 1800;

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
  }, 2000);
});
