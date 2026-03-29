const panels = [...document.querySelectorAll(".panel")];
const links = [...document.querySelectorAll(".step-link")];
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

let currentIndex = 0;

function showPanel(index) {
  currentIndex = Math.max(0, Math.min(index, panels.length - 1));

  panels.forEach((panel, panelIndex) => {
    panel.classList.toggle("active", panelIndex === currentIndex);
  });

  links.forEach((link, linkIndex) => {
    link.classList.toggle("active", linkIndex === currentIndex);
  });

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === panels.length - 1;

  const progress = ((currentIndex + 1) / panels.length) * 100;
  progressFill.style.width = `${progress}%`;
  progressText.textContent = `${currentIndex + 1} / ${panels.length}`;

  panels[currentIndex].scrollIntoView({ behavior: "smooth", block: "start" });
}

links.forEach((link, index) => {
  link.addEventListener("click", () => showPanel(index));
});

prevBtn.addEventListener("click", () => showPanel(currentIndex - 1));
nextBtn.addEventListener("click", () => showPanel(currentIndex + 1));

showPanel(0);
