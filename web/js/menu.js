$(document).ready(function () {
  $(".menu-button").on("click", function () {
    $(".main-nav").toggleClass("open");
  });

  $(".main-nav a").on("click", function () {
    $(".main-nav").removeClass("open");
  });
});