import tickIcon from "../assets/icons/tick.svg";
import starIcon from "../assets/icons/star.svg";

export default function ProfessionalCard({ professional }) {
  const initials = professional.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <article className="rounded-xl border border-line bg-white p-3 shadow-[0_1px_5px_rgba(30,27,75,0.04)]">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-light text-xs font-bold text-brand">
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h2 className="text-xs font-bold leading-tight text-ink">
              {professional.name}
            </h2>

            {professional.verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-light px-1.5 py-0.5 text-[9px] font-medium text-brand">
                <img src={tickIcon} alt="" className="h-3 w-3" /> I verifikuar
              </span>
            )}
          </div>

          <p className="mt-1 text-[10px] text-muted">
            {professional.category} · {professional.city}
          </p>

          <p className="mt-1 text-[10px] text-ink">
            <img src={starIcon} alt="" className="inline-block h-3 w-3" />{" "}
            {professional.rating.toFixed(1)} · {professional.reviews} vlerësime
          </p>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {professional.tags.split(" · ").map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-mist px-2 py-1 text-[9px] text-slate"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2">
        <p className="text-[10px] text-muted">
          nga{" "}
          <strong className="text-sm font-bold text-ink">
            {professional.price}€
          </strong>
        </p>

        <div className="flex items-center gap-1.5">
          <a
            href="profili.html"
            className="rounded-full border border-brand px-3 py-1.5 text-[9px] font-medium text-brand transition hover:bg-brand-light"
          >
            Shiko profilin
          </a>

          <a
            href="rezervo.html"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-brand px-3 py-1.5 text-[9px] font-medium text-white transition hover:bg-brand-dark"
          >
            Rezervo
          </a>
        </div>
      </div>
    </article>
  );
}




