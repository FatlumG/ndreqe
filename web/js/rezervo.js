const form = document.querySelector(".booking-form form");
const fields = form.querySelectorAll("input, select");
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
      error.textContent = isPastDate
        ? "Data nuk mund te jete ne te kaluaren."
        : "Kjo fushe eshte e detyrueshme.";

      field.parentElement.appendChild(error);
    }
  });

  if (!valid) return;
});
