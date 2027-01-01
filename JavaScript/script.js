const steps = document.querySelectorAll(".step");
let count = 0;

function update() {
  steps.forEach((step, i) => step.classList.toggle("show", i < count));
  count = (count + 1) % 10;
}

update();
setInterval(update, 1000);

const pages = ["../resume.png", "../resume-page2.png"];
let page = 0;

const image = document.querySelector(".scanner img");
const label = document.querySelector(".page-label");
const scanLine = document.querySelector(".scan-line");

scanLine.addEventListener("animationiteration", () => {
  page = (page + 1) % pages.length;
  image.src = pages[page];
  label.textContent = `Page ${page + 1} of ${pages.length}`;
});