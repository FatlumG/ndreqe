import { useState } from "react";
import { professionals } from "../data/professionals";
import ProfessionalCard from "./ProfessionalCard";

const PAGE_SIZE = 6;

export default function ProfessionalsList({ professionals: professionalsProp }) {
  const list = professionalsProp ?? professionals;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visibleProfessionals = list.slice(0, visibleCount);
  const hasMore = visibleCount < list.length;

  return (
    <section className="w-full">
      {list.length === 0 ? (
        <p className="rounded-xl border border-line bg-mist px-6 py-10 text-center text-muted">
          Nuk u gjet asnjë profesionist.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {visibleProfessionals.map((professional) => (
              <ProfessionalCard
                key={professional.name}
                professional={professional}
              />
            ))}
          </div>

          {hasMore && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() =>
                  setVisibleCount((current) => current + PAGE_SIZE)
                }
                className="rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:bg-brand-dark cursor-pointer"
              >
                Shfaq më shumë
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
