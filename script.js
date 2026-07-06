const texts = [
  "a payments flow.",
  "a booking system.",
  "a delivery tracker.",
  "a team hub.",
  "a growth engine."
];

const sceneIds = [
  "payments",
  "booking",
  "delivery",
  "team",
  "growth"
];

const textEl = document.getElementById("changingText");

let index = 0;

setInterval(() => {

  textEl.classList.add("text-out");

  document
    .getElementById(sceneIds[index])
    .classList.remove("active");

  setTimeout(() => {

    index = (index + 1) % texts.length;

    textEl.textContent = texts[index];

    textEl.classList.remove("text-out");
    textEl.classList.add("text-in");

    document
      .getElementById(sceneIds[index])
      .classList.add("active");

    setTimeout(() => {
      textEl.classList.remove("text-in");
    }, 600);

  }, 500);

}, 3000);