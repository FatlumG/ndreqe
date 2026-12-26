export function sortProfessionals(list, sort) {
  const sorted = [...list];

  if (sort === "price-low") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sort === "price-high") {
    sorted.sort((a, b) => b.price - a.price);
  } else {
    sorted.sort((a, b) => b.rating - a.rating);
  }

  return sorted;
}