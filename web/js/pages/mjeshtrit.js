const professionals = [
  {
    name: "Drita Berisha",
    category: "Pastrim",
    city: "Prizren",
    price: 12,
    rating: 5.0,
    reviews: 86,
    tags: "Pastrim i thellë · Produkte eko",
  },
  {
    name: "Arben Krasniqi",
    category: "Elektricist",
    city: "Prishtinë",
    price: 15,
    rating: 4.9,
    reviews: 127,
    tags: "Urgjenca · Furnizim",
  },
  {
    name: "Teuta Rexhepi",
    category: "Hidraulik",
    city: "Gjilan",
    price: 14,
    rating: 4.9,
    reviews: 77,
    tags: "Zyra · Furnizim",
  },
  {
    name: "Faton Gashi",
    category: "Hidraulik",
    city: "Pejë",
    price: 18,
    rating: 4.8,
    reviews: 203,
    tags: "Urgjenca · Boiler",
  },
  {
    name: "Ilir Morina",
    category: "Mekanik",
    city: "Ferizaj",
    price: 30,
    rating: 4.8,
    reviews: 141,
    tags: "Në vend · Diagnostikim",
  },
  {
    name: "Blerim Hoxha",
    category: "Montues",
    city: "Prishtinë",
    price: 20,
    rating: 4.7,
    reviews: 64,
    tags: "Mobilje · Furnizim",
  },
  {
    name: "Artan Bajrami",
    category: "Lyerje",
    city: "Gjakovë",
    price: 25,
    rating: 4.6,
    reviews: 52,
    tags: "Lyerje e brendshme · Riparime",
  },
  {
    name: "Elda Shala",
    category: "Pastrim",
    city: "Mitrovicë",
    price: 16,
    rating: 4.5,
    reviews: 39,
    tags: "Pastrim shtëpie · Pastrim pas renovimit",
  },
];

const grid = document.querySelector(".professionals-grid");

function createCard(p) {
  const initials = p.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return `
    <article class="professional-card">
      <div class="professional-info">
        <div class="professional-avatar">${initials}</div>
        <div>
          <h2>${p.name}</h2>
          <span class="verified-badge">✓ I verifikuar</span>
          <p>${p.category} · ${p.city}</p>
          <p class="rating">★ ${p.rating.toFixed(1)} · ${p.reviews} vlerësime</p>
        </div>
      </div>
      <p class="professional-tags">${p.tags}</p>
      <div class="professional-footer">
        <p>Nga <strong>${p.price}€</strong></p>
        <a href="profili.html">Shiko profilin</a>
        <a href="rezervo.html" class="btn-primary">Rezervo</a>
      </div>
    </article>
  `;
}

function showProfessionals(list) {
  grid.innerHTML = list.map(createCard).join("");
}

showProfessionals(professionals);
