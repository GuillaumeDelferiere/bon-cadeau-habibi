const card = document.getElementById("card");
const front = document.getElementById("front");
const back = document.getElementById("back");
const scene = document.getElementById("scene");

// Ciel étoilé
const sky = document.querySelector(".sky");
for (let i = 0; i < 60; i++) {
  const s = document.createElement("span");
  s.className = "star";
  s.style.left = Math.random() * 100 + "%";
  s.style.top = Math.random() * 100 + "%";
  s.style.setProperty("--d", 3 + Math.random() * 4 + "s");
  s.style.setProperty("--delay", Math.random() * 5 + "s");
  sky.appendChild(s);
}

function burst() {
  for (let i = 0; i < 26; i++) {
    const sp = document.createElement("span");
    sp.className = "spark";
    sp.textContent = "✦";
    const angle = (Math.PI * 2 * i) / 26 + Math.random() * 0.3;
    const dist = 160 + Math.random() * 140;
    sp.style.setProperty("--x", Math.cos(angle) * dist + "px");
    sp.style.setProperty("--y", Math.sin(angle) * dist + "px");
    sp.style.setProperty("--r", Math.random() * 360 + "deg");
    sp.style.fontSize = 10 + Math.random() * 14 + "px";
    scene.appendChild(sp);
    sp.addEventListener("animationend", () => sp.remove());
  }
}

function setOpen(open) {
  card.classList.toggle("is-open", open);
  front.setAttribute("aria-hidden", open);
  back.setAttribute("aria-hidden", !open);
  if (open) {
    burst();
    setTimeout(() => document.getElementById("close").focus({ preventScroll: true }), 900);
  }
}

front.addEventListener("click", () => setOpen(true));
document.getElementById("close").addEventListener("click", () => setOpen(false));
