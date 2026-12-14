const form = document.querySelector(".booking-form form");
const date = document.getElementById("data");

let messageTimeout;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!form.checkValidity() || !date.value) {
    form.reportValidity();
    return;
  }

  const formattedDate = new Intl.DateTimeFormat("sq-XK", {
    day: "numeric",
    month: "long",
  }).format(new Date(`${date.value}T00:00:00`));

  form.querySelector(".success-message")?.remove();
  clearTimeout(messageTimeout);

  const message = document.createElement("p");
  message.className = "success-message";
  message.textContent = `Rezervimi u konfirmua për ${formattedDate}.`;

  form.appendChild(message);

  messageTimeout = setTimeout(() => message.remove(), 4000);
});
