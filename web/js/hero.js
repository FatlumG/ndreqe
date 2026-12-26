const forma = document.querySelector(".hero-filters");
const fushaSherbimi = document.getElementById("sherbimi");
const mesazhi = document.getElementById("mesazhi-gabimit");

forma.addEventListener("submit", function (event) {
  if (fushaSherbimi.value.trim() === "") {
    event.preventDefault();
    mesazhi.style.display = "block";
  } else {
    mesazhi.style.display = "none";
  }
});
