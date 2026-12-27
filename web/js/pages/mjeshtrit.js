const PAGE_SIZE = 6;
let visibleCount = PAGE_SIZE;

const professionals = [
  {
    name: "Drita Berisha",
    category: "Pastrim",
    city: "Prizren",
    price: 12,
    rating: 5.0,
    reviews: 86,
    verified: true,
    tags: "Pastrim i thellë · Produkte eko",
  },
  {
    name: "Arben Krasniqi",
    category: "Elektricist",
    city: "Prishtinë",
    price: 15,
    rating: 4.9,
    reviews: 127,
    verified: true,
    tags: "Urgjenca · Furnizim",
  },
  {
    name: "Teuta Rexhepi",
    category: "Hidraulik",
    city: "Gjilan",
    price: 14,
    rating: 4.9,
    reviews: 77,
    verified: true,
    tags: "Zyra · Furnizim",
  },
  {
    name: "Faton Gashi",
    category: "Hidraulik",
    city: "Pejë",
    price: 18,
    rating: 4.8,
    reviews: 203,
    verified: true,
    tags: "Urgjenca · Boiler",
  },
  {
    name: "Ilir Morina",
    category: "Mekanik",
    city: "Ferizaj",
    price: 30,
    rating: 4.8,
    reviews: 141,
    verified: true,
    tags: "Në vend · Diagnostikim",
  },
  {
    name: "Blerim Hoxha",
    category: "Montues",
    city: "Prishtinë",
    price: 20,
    rating: 4.7,
    reviews: 64,
    verified: false,
    tags: "Mobilje · Furnizim",
  },
  {
    name: "Artan Bajrami",
    category: "Lyerje",
    city: "Gjakovë",
    price: 25,
    rating: 4.6,
    reviews: 52,
    verified: false,
    tags: "Lyerje e brendshme · Riparime",
  },
  {
    name: "Elda Shala",
    category: "Pastrim",
    city: "Mitrovicë",
    price: 16,
    rating: 4.5,
    reviews: 39,
    verified: true,
    tags: "Pastrim shtëpie · Pastrim pas renovimit",
  },
];

// Elementet nga HTML
const grid = document.querySelector(".professionals-grid");
const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector(".search-form input[name='search']");
const filtersForm = document.querySelector(".filters form");
const categoryBoxes = document.querySelectorAll("input[name='category']");
const citySelect = document.querySelector("select[name='city']");
const priceInput = document.getElementById("price");
const priceOutput = document.getElementById("price-value");
const verifiedBox = document.querySelector("input[name='verified']");
const sortSelect = document.getElementById("sort");
const countText = document.querySelector(".results-count strong");
const activeBox = document.querySelector(".active-filters");
const emptyState = document.querySelector(".empty-state");
const loadMore = document.querySelector(".load-more");

// Heq shkronjat e mëdha dhe ë, ç (që "arben" të gjejë "Arben", "prishtine" të gjejë "Prishtinë")
function simple(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/ë/g, "e")
    .replace(/ç/g, "c");
}

function createCard(p) {
  const initials = p.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  const badge = p.verified
    ? '<span class="verified-badge">✓ I verifikuar</span>'
    : "";

  return `
    <article class="professional-card">
      <div class="professional-info">
        <div class="professional-avatar">${initials}</div>
        <div>
          <h2>${p.name}</h2>
          ${badge}
          <p>${p.category} · ${p.city}</p>
          <p class="rating">★ ${p.rating.toFixed(1)} · ${p.reviews} vlerësime</p>
        </div>
      </div>
      <p class="professional-tags">${p.tags}</p>
      <div class="professional-footer">
        <p>Nga <strong>${p.price}€</strong></p>
        <a href="profili.html" class="btn-profile">Shiko profilin</a>
        <a href="rezervo.html" class="btn-primary">Rezervo</a>
      </div>
    </article>
  `;
}

// Lexon çfarë ka zgjedhur përdoruesi
function getFilters() {
  const categories = [...categoryBoxes]
    .filter((box) => box.checked)
    .map((box) => box.value);

  return {
    search: simple(searchInput.value.trim()),
    categories: categories,
    city: simple(citySelect.value),
    rating: Number(
      document.querySelector("input[name='rating']:checked").value,
    ),
    price: Number(priceInput.value),
    verified: verifiedBox.checked,
  };
}

// filter(): lë vetëm ata që i plotësojnë të gjitha kushtet
function filterProfessionals(list, f) {
  return list.filter((p) => {
    const text = simple(p.name + " " + p.category + " " + p.tags);

    return (
      text.includes(f.search) &&
      (f.categories.length === 0 ||
        f.categories.includes(simple(p.category))) &&
      (f.city === "" || f.city === simple(p.city)) &&
      p.rating >= f.rating &&
      p.price <= f.price &&
      (!f.verified || p.verified)
    );
  });
}

function sortProfessionals(list, how) {
  const sorted = [...list];

  if (how === "rating") sorted.sort((a, b) => b.rating - a.rating);
  if (how === "price-low") sorted.sort((a, b) => a.price - b.price);
  if (how === "price-high") sorted.sort((a, b) => b.price - a.price);

  return sorted;
}

// Tag-et lart (4.0 e lartë ×, Të verifikuar × ...)
function showActiveFilters(f) {
  const tags = [];

  f.categories.forEach((c) => {
    tags.push({
      type: "category",
      value: c,
      label: c[0].toUpperCase() + c.slice(1),
    });
  });
  if (f.city !== "") {
    tags.push({
      type: "city",
      value: "",
      label: citySelect.options[citySelect.selectedIndex].text,
    });
  }
  if (f.rating > 0) {
    tags.push({
      type: "rating",
      value: "",
      label: f.rating.toFixed(1) + " e lartë",
    });
  }
  if (f.price < 100) {
    tags.push({ type: "price", value: "", label: "Deri në " + f.price + "€" });
  }
  if (f.verified) {
    tags.push({ type: "verified", value: "", label: "Të verifikuar" });
  }

  const tagsHtml = tags
    .map(
      (t) => `
        <span class="filter-tag">
          ${t.label}
          <button type="button" data-type="${t.type}" data-value="${t.value}">×</button>
        </span>`,
    )
    .join("");

  activeBox.innerHTML =
    tagsHtml +
    '<a href="mjeshtrit.html" class="clear-filters">Pastro të gjitha</a>';
}

// Funksioni kryesor: filtro, rendit, shfaq
function applyFilters() {
  const f = getFilters();
  const result = sortProfessionals(
    filterProfessionals(professionals, f),
    sortSelect.value,
  );

  countText.textContent = result.length + " mjeshtër u gjetën";
  showActiveFilters(f);

  grid.innerHTML = result.slice(0, visibleCount).map(createCard).join("");

  emptyState.hidden = result.length > 0;
  loadMore.hidden = visibleCount >= result.length;
}

function onFilterChange() {
  visibleCount = PAGE_SIZE;
  applyFilters();
}

function updatePriceText() {
  priceOutput.textContent = priceInput.value + "€";
}

function resetFilters() {
  filtersForm.reset();
  document.querySelector("input[name='rating'][value='0']").checked = true;
  priceInput.value = 100;
  updatePriceText();
  searchInput.value = "";
  sortSelect.value = "rating";
  onFilterChange();
}

// Heq një filtër kur klikohet ×
function removeFilter(type, value) {
  if (type === "category") {
    categoryBoxes.forEach((box) => {
      if (box.value === value) box.checked = false;
    });
  }
  if (type === "city") citySelect.value = "";
  if (type === "rating")
    document.querySelector("input[name='rating'][value='0']").checked = true;
  if (type === "price") {
    priceInput.value = 100;
    updatePriceText();
  }
  if (type === "verified") verifiedBox.checked = false;
}

// Eventet
searchInput.addEventListener("input", onFilterChange);

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  onFilterChange();
});

filtersForm.addEventListener("submit", (e) => {
  e.preventDefault();
  onFilterChange();
});

filtersForm.addEventListener("change", onFilterChange);

priceInput.addEventListener("input", () => {
  updatePriceText();
  onFilterChange();
});

sortSelect.addEventListener("change", onFilterChange);

loadMore.addEventListener("click", () => {
  visibleCount += PAGE_SIZE;
  applyFilters();
});

document.addEventListener("click", (e) => {
  if (
    e.target.closest(".clear-filters") ||
    e.target.closest(".empty-state a")
  ) {
    e.preventDefault();
    resetFilters();
  }

  if (e.target.matches(".filter-tag button")) {
    removeFilter(e.target.dataset.type, e.target.dataset.value);
    onFilterChange();
  }
});

// Merr të dhënat e kërkimit nga faqja kryesore
const urlParams = new URLSearchParams(window.location.search);

const sherbimiNgaBallina = urlParams.get("sherbimi");
const qytetiNgaBallina = urlParams.get("qyteti");
const kerkimiEkzistues = urlParams.get("search");

if (sherbimiNgaBallina) {
  searchInput.value = sherbimiNgaBallina;
} else if (kerkimiEkzistues) {
  searchInput.value = kerkimiEkzistues;
}

if (qytetiNgaBallina) {
  const opsioniQytetit = [...citySelect.options].find(
    (option) => simple(option.textContent) === simple(qytetiNgaBallina),
  );

  if (opsioniQytetit) {
    citySelect.value = opsioniQytetit.value;
  }
}

updatePriceText();
applyFilters();

// Filtrat: hapur në PC, mbyllur në telefon
if (window.innerWidth > 700) {
  document.querySelector(".filters-panel").open = true;
}