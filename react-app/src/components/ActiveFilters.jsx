export default function ActiveFilters({ filters, setFilters, onReset }) {
  const tags = [];

  if (filters.search && filters.search.trim() !== "") {
    tags.push({
      id: "search",
      label: `Kërkim: ${filters.search}`,
      onRemove: () => setFilters({ ...filters, search: "" }),
    });
  }

  if (filters.categories && filters.categories.length > 0) {
    filters.categories.forEach((cat) => {
      tags.push({
        id: `cat-${cat}`,
        label: `Kategoria: ${cat}`,
        onRemove: () =>
          setFilters({
            ...filters,
            categories: filters.categories.filter((item) => item !== cat),
          }),
      });
    });
  }

  if (filters.city && filters.city !== "") {
    tags.push({
      id: "city",
      label: `Qyteti: ${filters.city}`,
      onRemove: () => setFilters({ ...filters, city: "" }),
    });
  }

  if (filters.rating !== 4) {
    tags.push({
      id: "rating",
      label: `Vlerësimi: ${filters.rating}+`,
      onRemove: () => setFilters({ ...filters, rating: 4 }),
    });
  }

  if (filters.price !== 100) {
    tags.push({
      id: "price",
      label: `Çmimi: deri në ${filters.price}€`,
      onRemove: () => setFilters({ ...filters, price: 100 }),
    });
  }

  if (filters.verified) {
    tags.push({
      id: "verified",
      label: "Vetëm të verifikuar",
      onRemove: () => setFilters({ ...filters, verified: false }),
    });
  }

  if (tags.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2 my-3">
      {tags.map((tag) => (
        <span
          key={tag.id}
          className="inline-flex items-center gap-2 bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded-full"
        >
          {tag.label}
          <button
            type="button"
            onClick={tag.onRemove}
            className="font-bold cursor-pointer"
          >
            ×
          </button>
        </span>
      ))}

      <button
        type="button"
        onClick={onReset}
        className="text-xs underline text-gray-700 ml-2 cursor-pointer"
      >
        Pastro të gjitha
      </button>
    </div>
  );
}