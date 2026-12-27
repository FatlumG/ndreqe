$(document).ready(function () {
  // 1. Array me rezervime
  let bookings = [
    {
      id: "#ND-20418",
      master: "Arben Krasniqi",
      initials: "AK",
      service: "Riparim i rrjedhjes",
      date: "15.01.2027",
      time: "14:30",
      price: 20,
      status: "upcoming",
    },
    {
      id: "#ND-20402",
      master: "Driton Berisha",
      initials: "DB",
      service: "Ndërrim prize",
      date: "18.01.2027",
      time: "10:00",
      price: 20,
      status: "upcoming",
    },
    {
      id: "#ND-20377",
      master: "Vjosa Hoxha",
      initials: "VH",
      service: "Pastrim apartamenti",
      date: "15.10.2026",
      time: "09:00",
      price: 25,
      status: "completed",
    },
    {
      id: "#ND-20351",
      master: "Blerim Gashi",
      initials: "BG",
      service: "Montim rafti",
      date: "10.10.2026",
      time: "16:00",
      price: 18,
      status: "completed",
    },
    {
      id: "#ND-20330",
      master: "Arben Krasniqi",
      initials: "AK",
      service: "Ndërrim rubineti",
      date: "02.10.2026",
      time: "12:00",
      price: 15,
      status: "cancelled",
    },
  ];

  // 2. Shfaq rezervimet në tabele
  function showBookings(list) {
    $("#bookingsBody").empty();

    for (let i = 0; i < list.length; i++) {
      let badge = "";
      let actions =
        "<button type='button' class='action-button'>Detajet</button>";

      if (list[i].status === "upcoming") {
        badge = "<span class='status-badge status-pending'>● Në pritje</span>";
        actions +=
          " <button type='button' class='action-button cancel-button'>Anulo</button>";
      } else if (list[i].status === "completed") {
        badge = "<span class='status-badge status-done'>● E kryer</span>";
        actions +=
          " <button type='button' class='action-button review-button'>Lër vlerësim</button>";
      } else {
        badge =
          "<span class='status-badge status-cancelled'>● E anuluar</span>";
      }

      $("#bookingsBody").append(
        "<tr>" +
          "<td>" +
          list[i].id +
          "</td>" +
          "<td><span class='master-avatar'>" +
          list[i].initials +
          "</span>" +
          list[i].master +
          "</td>" +
          "<td>" +
          list[i].service +
          "</td>" +
          "<td>" +
          list[i].date +
          "</td>" +
          "<td>" +
          list[i].time +
          "</td>" +
          "<td>" +
          list[i].price +
          "€</td>" +
          "<td>" +
          badge +
          "</td>" +
          "<td>" +
          actions +
          "</td>" +
          "</tr>",
      );
    }
  }

  // 3. Tab-at me filter()
  $(".tab-button").click(function () {
    let status = $(this).attr("data-status");

    // tab-i i klikuar bëhet aktiv
    $(".tab-button").attr("aria-pressed", "false");
    $(this).attr("aria-pressed", "true");

    if (status === "all") {
      showBookings(bookings);
    } else {
      let filtered = bookings.filter(function (b) {
        return b.status === status;
      });
      showBookings(filtered);
    }
  });

  // 4. Statistikat
  function showStats() {
    let upcoming = bookings.filter(function (b) {
      return b.status === "upcoming";
    });
    let completed = bookings.filter(function (b) {
      return b.status === "completed";
    });
    let cancelled = bookings.filter(function (b) {
      return b.status === "cancelled";
    });

    $("#statUpcoming").text(upcoming.length);
    $("#statDone").text(completed.length);
    $("#statCancelled").text(cancelled.length);

    // Totali i shpenzuar me reduce() (vetëm rezervimet e kryera)
    let total = completed.reduce(function (sum, b) {
      return sum + b.price;
    }, 0);

    $("#totalSpent").text(total + "€");
  }

  // 5. Shfaqja e pare
  showBookings(bookings);
  showStats();

  $(document).on("click", ".cancel-button", function () {
    // E gjejme rreshtin e rezervimit
    let row = $(this).closest("tr");

    // E ndryshojme statusin ne array
    let id = row.find("td").first().text();
    let booking = bookings.find((b) => b.id === id);
    booking.status = "cancelled";
    showStats();

    // E largojme rreshtin gradualisht
    row.fadeOut(400, function () {
      row.remove();
    });

    // E largojme mesazhin e vjetër
    $(".cancel-message").remove();

    // Shfaqim mesazhin e anulimit
    $(".table-wrapper").before(
      "<p class='cancel-message'>Rezervimi u anulua</p>",
    );

    // Mesazhi largohet pas 3 sekondash
    setTimeout(function () {
      $(".cancel-message").fadeOut(400, function () {
        $(this).remove();
      });
    }, 3000);
  });
});
