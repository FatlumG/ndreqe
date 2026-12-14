const form = document.querySelector(".booking-form form");
const fields = form.querySelectorAll("input, select, textarea");
const date = document.getElementById("data");

form.noValidate = true;
fields.forEach((field) => (field.required = true));

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let valid = true;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  fields.forEach((field) => {
    field.parentElement.querySelector(".error")?.remove();

    const isPastDate =
      field === date &&
      field.value &&
      new Date(`${field.value}T00:00:00`) < today;

    if (!field.value.trim() || isPastDate) {
      valid = false;

      const error = document.createElement("small");
      error.className = "error";
      error.style.color = "red";
      error.textContent = isPastDate
        ? "Date cannot be in the past."
        : "This field is required.";

      field.parentElement.appendChild(error);
    }
  });

  if (!valid) return;
});
