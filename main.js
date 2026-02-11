const number = document.getElementById("number");
const message = document.getElementById("message");
const controlNav = document.getElementById("controlNav");
const controlJump = document.getElementById("controlJump");

let step = 1;
const maxStep = 20;
const minStep = 1;

const actionsNav = [
  { label: "Previous", value: -1, bgColor: "orange" },
  { label: "Next", value: 1, bgColor: "green" },
];
const actionJump = [
  { label: "End", value: 20, bgColor: "red" },
  { label: "Start", value: 1, bgColor: "blue" },
];

actionsNav.forEach((action) => {
  const btn = document.createElement("button");
  btn.innerText = action.label;
  btn.dataset.change = action.value;
  btn.style.background = action.bgColor;
  controlNav.appendChild(btn);
});

actionJump.forEach((action) => {
  const btn = document.createElement("button");
  btn.innerText = action.label;
  btn.dataset.change = action.value;
  btn.style.background = action.bgColor;
  controlJump.appendChild(btn);
});

controlNav.addEventListener("click", (event) => {
  if (!event.target.dataset.change) return;
  changestep(Number(event.target.dataset.change));
});

controlJump.addEventListener("click", (event) => {
  if (!event.target.dataset.change) return;
  setstep(Number(event.target.dataset.change));
});

const navButtons = controlNav.querySelectorAll("button");
const jumpButtons = controlJump.querySelectorAll("button");

function updateUI() {
  number.innerText = step;

  if (step === maxStep) message.innerText = "Maximum steps taken";
  else if (step === minStep) message.innerText = "No steps taken";
  else message.innerText = "Take more steps!";

  // Disable Previous at min
  navButtons.forEach((btn) => {
    const delta = Number(btn.dataset.change);
    btn.disabled =
      (step === minStep && delta < 0) || (step === maxStep && delta > 0);
  });

  // Disable Start / End
  jumpButtons.forEach((btn) => {
    const value = Number(btn.dataset.change);
    btn.disabled = value === step;
  });
}

function changestep(delta) {
  const next = step + delta;
  if (next < minStep || next > maxStep) return;
  step = next;
  updateUI();
}
function setstep(value) {
  if (value < minStep || value > maxStep) return;
  step = value;
  updateUI();
}
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") changestep(-1);
  if (event.key === "ArrowRight") changestep(1);
  if (event.key === "Home") setstep(minStep);
  if (event.key === "End") setstep(maxStep);
});

updateUI();
