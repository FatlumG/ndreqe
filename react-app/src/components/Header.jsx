import { useState } from "react";
import logo from "../assets/logos/a.svg";

const navLinks = [
  { name: "Shërbimet", href: "#sherbimet" },
  { name: "Mjeshtrit", href: "#mjeshtrit" },
  { name: "Si funksionon", href: "#si-funksionon" },
  { name: "Rezervimet e mia", href: "#rezervimet" },
  { name: "Për profesionistët", href: "#profesionistet" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative bg-brand-light">
      <div className="mx-auto flex h-20 max-w-[1232px] items-center justify-between gap-4 px-4">
        <a href="/">
          <img src={logo} alt="Ndreqe Logo" className="h-8 w-auto" />
        </a>
        <nav
          className={`${open ? "flex" : "hidden"} absolute inset-x-4 top-full z-10 flex-col rounded-xl border border-line bg-white px-4 py-2 shadow-lg lg:static lg:flex lg:flex-row lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`py-3 text-sm font-medium hover:text-brand ${
                link.name === "Mjeshtrit" ? "text-brand" : "text-ink"
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#rezervo"
            className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Rezervo
          </a>
          <button
            type="button"
            aria-label="Hap menunë"
            onClick={() => setOpen(!open)}
            className="cursor-pointer px-2 text-2xl text-ink lg:hidden"
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
