const steps = document.querySelectorAll(".step");
let count = 0;

function update() {
  steps.forEach((step, i) => step.classList.toggle("show", i < count));
  count = (count + 1) % 10;
}

update();
setInterval(update, 1000);