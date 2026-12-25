
export default function ProfessionalCard({ professional }) {
  const initials = professional.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-700">
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-semibold text-gray-900">
              {professional.name}
            </h2>

            {professional.verified && (
              <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                ✓ I verifikuar
              </span>
            )}
          </div>

          <p className="mt-1 text-sm text-gray-500">
            {professional.category} · {professional.city}
          </p>

          <p className="mt-2 text-sm text-gray-700">
            <span className="text-amber-500">★</span>{" "}
            {professional.rating.toFixed(1)} · {professional.reviews} vlerësime
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm text-gray-600">
        {professional.tags}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4">
        <p className="text-sm text-gray-600">
          Nga <strong className="text-lg text-gray-900">{professional.price}€</strong>
        </p>

        <div className="flex flex-wrap gap-2">
          <a
            href="profili.html"
            className="rounded-lg border border-indigo-600 px-3 py-2 text-sm font-medium text-indigo-600 transition hover:bg-indigo-50"
          >
            Shiko profilin
          </a>

          <a
            href="rezervo.html"
            className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            Rezervo
          </a>
        </div>
      </div>
    </article>
  );
}
