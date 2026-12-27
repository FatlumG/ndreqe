import { useState } from "react";
import Header from "./components/Header";
import PageIntro from "./components/PageIntro";
import Filters from "./components/Filters";
import Toolbar from "./components/Toolbar";
import ActiveFilters from "./components/ActiveFilters";
import ProfessionalsList from "./components/ProfessionalsList";
import Footer from "./components/Footer";
import { professionals } from "./data/professionals";
import { filterProfessionals } from "./utils/filters";
import { sortProfessionals } from "./utils/sort";

const startFilters = {
  search: "",
  categories: [],
  city: "",
  rating: 4,
  price: 100,
  verified: false,
};

export default function App() {
  const [filters, setFilters] = useState(startFilters);
  const [sort, setSort] = useState("rating");

  const filtered = filterProfessionals(professionals, filters);
  const result = sortProfessionals(filtered, sort);

  function resetFilters() {
    setFilters({ ...startFilters, rating: 0 });
  }

  return (
    <>
      <Header />
      <PageIntro filters={filters} setFilters={setFilters} />

      <main className="mx-auto flex max-w-[1232px] flex-col gap-6 px-4 py-10 lg:flex-row lg:items-start">
        <Filters
          filters={filters}
          setFilters={setFilters}
          onReset={resetFilters}
        />

        <div className="min-w-0 flex-1">
          <Toolbar count={result.length} sort={sort} setSort={setSort} />
          <ActiveFilters
            filters={filters}
            setFilters={setFilters}
            onReset={resetFilters}
          />
          <ProfessionalsList professionals={result} />
        </div>
      </main>

      <Footer />
    </>
  );
}
