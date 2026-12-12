
$(document).ready(function () {

  $(".cancel-button").click(function () {

    // E gjejme rreshtin e rezervimit
    let row = $(this).closest("tr");

    // E largojme rreshtin gradualisht
    row.fadeOut(400, function () {
      row.remove();
    });

    // E largojme mesazhin e vjetër
    $(".cancel-message").remove();

    // Shfaqim mesazhin e anulimit
    $(".table-wrapper").before(
      "<p class='cancel-message'>Rezervimi u anulua</p>"
    );

    // Mesazhi largohet pas 3 sekondash
    setTimeout(function () {
      $(".cancel-message").fadeOut(400, function () {
        $(this).remove();
      });
    }, 3000);

  });

});