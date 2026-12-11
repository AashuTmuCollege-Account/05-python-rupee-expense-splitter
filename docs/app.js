const billEl = document.getElementById("bill");
const peopleEl = document.getElementById("people");
const tipEl = document.getElementById("tip");
const outEl = document.getElementById("per-person");
const themeBtn = document.getElementById("theme-btn");

function calculate() {
  const bill = Math.max(0, Number(billEl.value || 0));
  const people = Math.max(1, Number(peopleEl.value || 1));
  const tip = Math.max(0, Number(tipEl.value || 0));
  const total = bill * (1 + tip / 100);
  const each = total / people;
  outEl.textContent = `₹${each.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

[billEl, peopleEl, tipEl].forEach((el) => el.addEventListener("input", calculate));

themeBtn.addEventListener("click", () => {
  const dark = document.documentElement.getAttribute("data-theme") === "dark";
  document.documentElement.setAttribute("data-theme", dark ? "light" : "dark");
  themeBtn.textContent = dark ? "Dark" : "Light";
});

calculate();
