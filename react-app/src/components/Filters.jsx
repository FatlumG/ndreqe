import { useState } from "react";

const categories = [
  { value: "hidraulik", label: "Hidraulik" },
  { value: "elektricist", label: "Elektricist" },
  { value: "montues", label: "Montues" },
  { value: "pastrim", label: "Pastrim" },
  { value: "lyerje", label: "Lyerje" },
  { value: "mekanik", label: "Mekanik" },
];

const cities = [
  { value: "prishtine", label: "Prishtinë" },
  { value: "prizren", label: "Prizren" },
  { value: "gjilan", label: "Gjilan" },
  { value: "peje", label: "Pejë" },
  { value: "ferizaj", label: "Ferizaj" },
  { value: "gjakove", label: "Gjakovë" },
  { value: "mitrovice", label: "Mitrovicë" },
];

const ratings = [
  { value: 4.5, label: "4.5 e lart" },
  { value: 4, label: "4 e lart" },
  { value: 0, label: "Të gjitha vlerësimet" },
];

export default function Filters({ filters, setFilters, onReset }) {
  const [open, setOpen] = useState(false);

  const updateFilter = (key, value) => {
    setFilters((previousFilters) => ({
      ...previousFilters,
      [key]: value,
    }));
  };

  const toggleCategory = (category) => {
    const selectedCategories = filters.categories || [];

    const updatedCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((item) => item !== category)
      : [...selectedCategories, category];

    updateFilter("categories", updatedCategories);
  };

  return (
    <aside className="w-full rounded-xl border border-line bg-white p-5 shadow-sm lg:w-64 lg:shrink-0">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-heading font-bold text-ink">Filtrat</h2>
        <button
          type="button"
          onClick={onReset}
          className="ml-auto text-sm font-medium text-brand transition-colors hover:text-brand-dark"
        >
          Pastro filtrat
        </button>

        <button
          type="button"
          aria-label="Hap filtrat"
          onClick={() => setOpen(!open)}
          className="cursor-pointer px-2 text-2xl leading-none text-ink lg:hidden"
        >
          {open ? "−" : "+"}
        </button>
      </div>
      <div className={`${open ? "block" : "hidden"} mt-5 space-y-6 lg:block`}>
        {/* Categories */}
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-ink">
            Shërbimi
          </legend>
          <div className="space-y-3">
            {categories.map((category) => (
              <label
                key={category.value}
                className="flex cursor-pointer items-center gap-2 text-sm text-slate"
              >
                <input
                  type="checkbox"
                  checked={(filters.categories || []).includes(category.value)}
                  onChange={() => toggleCategory(category.value)}
                  className="h-4 w-4 accent-brand"
                />
                {category.label}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="border-t border-line" />

        {/* City */}
        <div>
          <label
            htmlFor="filter-city"
            className="mb-3 block text-sm font-semibold text-ink"
          >
            Qyteti
          </label>
          <select
            id="filter-city"
            value={filters.city}
            onChange={(event) => updateFilter("city", event.target.value)}
            className="w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-slate outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          >
            <option value="">Të gjitha qytetet</option>
            {cities.map((city) => (
              <option key={city.value} value={city.value}>
                {city.label}
              </option>
            ))}
          </select>
        </div>
        <div className="border-t border-line" />

        {/* Rating */}
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-ink">
            Vlerësimi
          </legend>
          <div className="space-y-3">
            {ratings.map((rating) => (
              <label
                key={rating.value}
                className="flex cursor-pointer items-center gap-2 text-sm text-slate"
              >
                <input
                  type="radio"
                  name="filter-rating"
                  value={rating.value}
                  checked={filters.rating === rating.value}
                  onChange={() => updateFilter("rating", rating.value)}
                  className="h-4 w-4 accent-brand"
                />
                {rating.label}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="border-t border-line" />

        {/* Price */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <label
              htmlFor="filter-price"
              className="text-sm font-semibold text-ink"
            >
              Çmimi maksimal
            </label>
            <span className="text-sm font-semibold text-brand">
              {filters.price}€
            </span>
          </div>
          <input
            id="filter-price"
            type="range"
            min="10"
            max="100"
            step="5"
            value={filters.price}
            onChange={(event) =>
              updateFilter("price", Number(event.target.value))
            }
            className="w-full cursor-pointer accent-brand"
          />
          <div className="flex justify-between text-xs text-muted">
            <span>10€</span>
            <span>100€</span>
          </div>
        </div>
        <div className="border-t border-line" />

        {/* Verified */}
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate">
          <input
            type="checkbox"
            checked={filters.verified}
            onChange={(event) => updateFilter("verified", event.target.checked)}
            className="h-4 w-4 accent-brand"
          />
          Vetëm të verifikuar
        </label>
      </div>
    </aside>
  );
}
