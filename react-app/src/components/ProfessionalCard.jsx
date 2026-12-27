import tickIcon from "../assets/icons/tick.svg";
import star from "../assets/icons/review-star.svg";

export default function ProfessionalCard({ professional }) {
  const initials = professional.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-5">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-light text-lg font-bold text-brand">
          {initials}
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-heading font-bold text-ink">
              {professional.name}
            </h2>

            {professional.verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-light px-2 py-0.5 text-xs font-medium text-brand">
                <img src={tickIcon} alt="" className="h-3 w-3" /> I verifikuar
              </span>
            )}
          </div>

          <p className="mt-1 text-sm text-muted">
            {professional.category} · {professional.city}
          </p>

          <p className="mt-1 text-sm text-ink flex gap-2">
            <img src={star} alt="star icon" className="w-3" />
            {professional.rating.toFixed(1)} · {professional.reviews} vlerësime
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {professional.tags.split(" · ").map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-mist px-3 py-1 text-xs text-slate"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <p className="text-sm text-muted">
          nga{" "}
          <strong className="text-xl font-bold text-ink">
            {professional.price}€
          </strong>
        </p>

        <div className="flex gap-2">
          <a
            href="profili.html"
            className="rounded-full border border-brand px-4 py-2 text-sm font-medium text-brand hover:bg-brand-light"
          >
            Shiko profilin
          </a>

          <a
            href="rezervo.html"
            className="rounded-full border border-brand bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark"
          >
            Rezervo
          </a>
        </div>
      </div>
    </article>
  );
}
