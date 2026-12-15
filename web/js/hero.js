const butoni = document.getElementById("kerko-btn");
const fushaSherbimi = document.getElementById("sherbimi");
const mesazhi = document.getElementById("mesazhi-gabimit");

butoni.addEventListener("click", function () {
  if (fushaSherbimi.value.trim() === "") {
    mesazhi.style.display = "block";
  } else {
    mesazhi.style.display = "none";
    window.location.href = "mjeshtrit.html";
  }
});
