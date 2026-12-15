const form = document.querySelector(".booking-form form");
const steps = document.querySelectorAll(".booking-step");
const stepIndicators = document.querySelectorAll(".steps li");

const sherbimi = document.getElementById("sherbimi");
const date = document.getElementById("data");
const timeSlots = document.querySelector(".time-slots");
const emri = document.getElementById("emri");
const telefoni = document.getElementById("telefoni");

const confirmButton = document.getElementById("confirm-booking");
const previousStep2 = document.getElementById("previous-step-2");
const successMessage = document.querySelector(".success-message");

const months = [
  "janar",
  "shkurt",
  "mars",
  "prill",
  "maj",
  "qershor",
  "korrik",
  "gusht",
  "shtator",
  "tetor",
  "nëntor",
  "dhjetor",
];

let messageTimeout;

const today = new Date();
const localToday = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");

date.min = localToday;

function showStep(step) {
  steps.forEach((item) => {
    item.hidden = Number(item.dataset.step) !== step;
  });

  stepIndicators.forEach((item) => {
    const number = Number(item.dataset.step);

    item.classList.toggle("active", number === step);
    item.classList.toggle("completed", number < step);
  });

  document.querySelector(".booking-form h2").textContent = stepIndicators[
    step - 1
  ].textContent
    .trim()
    .replace(/^\d+\s*/, "");
}

function showError(group, message) {
  group.querySelector(".error")?.remove();

  const error = document.createElement("small");
  error.className = "error";
  error.textContent = message;

  group.appendChild(error);
  return false;
}

function validateStep1() {
  let valid = true;

  const serviceGroup = sherbimi.closest(".form-group");
  const dateGroup = date.closest(".form-group");
  const timeGroup = timeSlots.closest(".form-group");

  form.querySelectorAll(".error").forEach((error) => error.remove());

  if (!sherbimi.value) {
    showError(serviceGroup, "Ju lutem zgjidhni shërbimin.");
    valid = false;
  }

  if (!date.value) {
    showError(dateGroup, "Ju lutem zgjidhni datën.");
    valid = false;
  } else if (date.value < localToday) {
    showError(dateGroup, "Data nuk mund të jetë në të kaluarën.");
    valid = false;
  }

  if (!timeSlots.querySelector(".selected")) {
    showError(timeGroup, "Ju lutem zgjidhni orarin.");
    valid = false;
  }

  return valid;
}

function validateStep2() {
  let valid = true;

  form.querySelectorAll(".error").forEach((error) => error.remove());

  if (!emri.value.trim()) {
    showError(emri.closest(".form-group"), "Ju lutem shkruani emrin.");
    valid = false;
  }

  const phone = telefoni.value.replace(/[\s-]/g, "");

  if (!/^(?:\+383|0)4\d{7}$/.test(phone)) {
    showError(
      telefoni.closest(".form-group"),
      "Shkruani një numër valid (+383 ose 04X).",
    );
    valid = false;
  }

  return valid;
}

function formatDate(value) {
  const [year, month, day] = value.split("-").map(Number);

  return `${day} ${months[month - 1]}`;
}

function updateSummary() {
  const selectedService = sherbimi.options[sherbimi.selectedIndex];

  const serviceName = selectedService.textContent.replace(
    /\s*[–-]\s*\d+(?:[.,]\d+)?\s*€\s*$/,
    "",
  );

  const selectedTime = timeSlots.querySelector(".selected");

  document.getElementById("summary-service").textContent = serviceName;

  document.getElementById("summary-price").textContent = `${sherbimi.value}€`;

  document.getElementById("summary-date").textContent = formatDate(date.value);

  document.getElementById("summary-time").textContent =
    selectedTime.textContent.trim();

  document.getElementById("summary-name").textContent = emri.value.trim();

  document.getElementById("summary-phone").textContent = telefoni.value.trim();
}

function resetBooking() {
  clearTimeout(messageTimeout);

  form.reset();

  timeSlots.querySelector(".selected")?.classList.remove("selected");
  timeSlots.querySelector('[data-time="10:30"]')?.classList.add("selected");

  form.querySelectorAll(".error").forEach((error) => error.remove());

  successMessage.hidden = true;
  successMessage.textContent = "";

  confirmButton.disabled = false;
  previousStep2.disabled = false;

  showStep(1);
}

timeSlots.addEventListener("click", (e) => {
  const button = e.target.closest("button");

  if (!button || button.disabled) return;

  timeSlots.querySelector(".selected")?.classList.remove("selected");
  button.classList.add("selected");

  timeSlots.closest(".form-group").querySelector(".error")?.remove();
});

document.getElementById("next-step").addEventListener("click", () => {
  if (validateStep1()) showStep(2);
});

document.getElementById("previous-step").addEventListener("click", () => {
  showStep(1);
});

document.getElementById("next-step-2").addEventListener("click", () => {
  if (validateStep2()) {
    updateSummary();
    showStep(3);
  }
});

previousStep2.addEventListener("click", () => {
  showStep(2);
});

confirmButton.addEventListener("click", () => {
  const formattedDate = formatDate(date.value);

  successMessage.textContent = `Rezervimi u konfirmua për ${formattedDate}.`;

  successMessage.hidden = false;

  confirmButton.disabled = true;
  previousStep2.disabled = true;

  messageTimeout = setTimeout(() => {
    resetBooking();
  }, 4000);
});

showStep(1);
