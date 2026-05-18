const orb = document.querySelector(".orb");
const statusText = document.querySelector(".status-card p");
const steps = document.querySelectorAll(".step");

steps.forEach((step) => {
  step.addEventListener("click", () => {
    steps.forEach((item) => item.classList.remove("active"));
    step.classList.add("active");

    orb.style.background = step.dataset.color;
    statusText.textContent = step.textContent.replace(/\s+/g, " ").trim();
  });
});
