const packages = {
  starter: {
    title: "New businesses that need a polished online home.",
    body:
      "Includes a custom homepage, mobile styling, contact section, launch checklist, and basic search setup.",
  },
  campaign: {
    title: "Teams promoting a service, event, offer, or local launch.",
    body:
      "Includes focused copy, conversion layout, tracking-ready buttons, and creative direction for matching ads.",
  },
  growth: {
    title: "Established brands whose website no longer matches their quality.",
    body:
      "Includes messaging updates, visual polish, lead-flow improvements, and a prioritized refresh plan.",
  },
};

const packageButtons = document.querySelectorAll(".package");
const packageDetail = document.querySelector(".package-detail");

packageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedPackage = packages[button.dataset.package];

    packageButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    packageDetail.querySelector("h3").textContent = selectedPackage.title;
    packageDetail.querySelector("p:last-child").textContent = selectedPackage.body;
  });
});
