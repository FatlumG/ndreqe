// "Prishtinë" -> "prishtine"
function simple(text) {
  return text.toLowerCase().replaceAll("ë", "e").replaceAll("ç", "c");
}

export function filterProfessionals(list, filters) {
  const search = simple(filters.search.trim());

  return list.filter((p) => {
    const text = simple(p.name + " " + p.category + " " + p.tags);
    const category = simple(p.category);
    const city = simple(p.city);

    if (!text.includes(search)) return false;
    if (filters.categories.length > 0 && !filters.categories.includes(category))
      return false;
    if (filters.city !== "" && filters.city !== city) return false;
    if (p.rating < filters.rating) return false;
    if (p.price > filters.price) return false;
    if (filters.verified && !p.verified) return false;

    return true;
  });
}
