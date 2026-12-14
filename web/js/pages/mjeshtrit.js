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

const grid = document.querySelector(".professionals-grid");
const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector(".search-form input");
const filtersForm = document.querySelector(".filters form");
const sortSelect = document.getElementById("sort");
const priceInput = document.getElementById("price");
const priceOutput = document.getElementById("price-value");
const resultsCount = document.querySelector(".results-count strong");
const activeFilters = document.querySelector(".active-filters");
const emptyState = document.querySelector(".empty-state");
const loadMoreButton = document.querySelector(".load-more");

const PAGE_SIZE = 6;
let visibleCount = PAGE_SIZE;

function simple(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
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
        <a href="profili.html">Shiko profilin</a>
        <a href="rezervo.html" class="btn-primary">Rezervo</a>
      </div>
    </article>
  `;
}

function showProfessionals(list) {
  grid.innerHTML = list.map(createCard).join("");
}

function getFilters() {
  return {
    text: simple(searchInput.value.trim()),
    categories: Array.from(
      filtersForm.querySelectorAll('input[name="category"]:checked'),
    ).map((box) => box.value),
    city: filtersForm.elements["city"].value,
    rating: Number(
      filtersForm.querySelector('input[name="rating"]:checked').value,
    ),
    maxPrice: Number(priceInput.value),
    verifiedOnly: filtersForm.elements["verified"].checked,
  };
}

function filterProfessionals(list, f) {
  return list.filter(
    (p) =>
      simple(p.name).includes(f.text) &&
      (f.categories.length === 0 ||
        f.categories.includes(simple(p.category))) &&
      (f.city === "" || f.city === simple(p.city)) &&
      p.rating >= f.rating &&
      p.price <= f.maxPrice &&
      (!f.verifiedOnly || p.verified),
  );
}

function sortProfessionals(list) {
  const sorted = [...list];

  if (sortSelect.value === "price-low") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortSelect.value === "price-high") {
    sorted.sort((a, b) => b.price - a.price);
  } else {
    sorted.sort((a, b) => b.rating - a.rating);
  }

  return sorted;
}

function showActiveFilters(f) {
  const tags = [];

  f.categories.forEach((c) => {
    tags.push({
      label: c[0].toUpperCase() + c.slice(1),
      type: "category",
      value: c,
    });
  });

  if (f.city !== "") {
    const cityName =
      filtersForm.elements["city"].selectedOptions[0].textContent;
    tags.push({ label: cityName, type: "city", value: "" });
  }

  if (f.rating > 0) {
    tags.push({
      label: `${f.rating.toFixed(1)} e lartë`,
      type: "rating",
      value: "",
    });
  }

  if (f.maxPrice < Number(priceInput.max)) {
    tags.push({ label: `Deri në ${f.maxPrice}€`, type: "price", value: "" });
  }

  if (f.verifiedOnly) {
    tags.push({ label: "Të verifikuar", type: "verified", value: "" });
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

  const clearLink = tags.length
    ? '<a href="mjeshtrit.html" class="clear-filters">Pastro të gjitha</a>'
    : "";

  activeFilters.innerHTML = tagsHtml + clearLink;
}

function applyFilters() {
  const filters = getFilters();
  const result = sortProfessionals(filterProfessionals(professionals, filters));

  priceOutput.textContent = `${priceInput.value}€`;
  resultsCount.textContent = `${result.length} mjeshtër u gjetën`;
  showActiveFilters(filters);
  showProfessionals(result.slice(0, visibleCount));

  emptyState.hidden = result.length > 0;
  loadMoreButton.hidden = visibleCount >= result.length;
}

function onFilterChange() {
  visibleCount = PAGE_SIZE;
  applyFilters();
}

function resetFilters() {
  filtersForm.reset();
  searchInput.value = "";
  onFilterChange();
}

searchInput.addEventListener("input", onFilterChange);
filtersForm.addEventListener("change", onFilterChange);
priceInput.addEventListener("input", onFilterChange);
sortSelect.addEventListener("change", onFilterChange);

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  onFilterChange();
});

filtersForm.addEventListener("submit", (e) => {
  e.preventDefault();
  onFilterChange();
});

filtersForm.querySelector(".clear-filters").addEventListener("click", (e) => {
  e.preventDefault();
  resetFilters();
});

activeFilters.addEventListener("click", (e) => {
  if (e.target.closest(".clear-filters")) {
    e.preventDefault();
    resetFilters();
    return;
  }

  const button = e.target.closest("button");
  if (!button) return;

  const { type, value } = button.dataset;

  if (type === "category") {
    filtersForm.querySelector(
      `input[name="category"][value="${value}"]`,
    ).checked = false;
  } else if (type === "city") {
    filtersForm.elements["city"].value = "";
  } else if (type === "rating") {
    filtersForm.querySelector('input[name="rating"][value="0"]').checked = true;
  } else if (type === "price") {
    priceInput.value = priceInput.max;
  } else if (type === "verified") {
    filtersForm.elements["verified"].checked = false;
  }

  onFilterChange();
});

loadMoreButton.addEventListener("click", () => {
  visibleCount += PAGE_SIZE;
  applyFilters();
});

applyFilters();
