import logo from "../assets/logos/a.svg";
import facebookIcon from "../assets/icons/facebook.svg";
import instagramIcon from "../assets/icons/instagram.svg";
import linkedinIcon from "../assets/icons/linkedin.svg";

const INK = "var(--color-ink, #1e1b4b)";
const MUTED = "#64748b";

const cols = [
  ["Kompania", ["Rreth nesh", "Karriera", "Kontakt"]],
  ["Shërbimet", ["Elektricist", "Hidraulik", "Pastrim", "Lyerje"]],
  ["Ndihma", ["Pyetje të shpeshta", "Kushtet e përdorimit", "Privatësia"]],
];

const socials = [
  ["Facebook", facebookIcon],
  ["Instagram", instagramIcon],
  ["LinkedIn", linkedinIcon],
];

const btn = {
  width: 42,
  height: 42,
  borderRadius: "50%",
  background: "transparent",
  display: "grid",
  placeItems: "center",
  textDecoration: "none",
  overflow: "hidden",
};

export default function Footer() {
  return (
    <footer
      style={{
        background: "#fff",
        borderTop: "1px solid #eef2ff",
        padding: "48px 16px 28px",
      }}
    >
      <div
        style={{ maxWidth: "var(--container-width, 1200px)", margin: "0 auto" }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
            gap: 32,
          }}
        >
          <div>
            <a
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                textDecoration: "none",
              }}
            >
              <img
                src={logo}
                alt="Ndreqe Logo"
                style={{ height: 32, width: "auto", objectFit: "contain" }}
              />
            </a>
            <p
              style={{
                margin: "12px 0 0",
                fontSize: 13,
                color: MUTED,
                maxWidth: 230,
              }}
            >
              Profesionistë të besuar për shtëpinë tënde, në gjithë Kosovën.
            </p>
          </div>

          {cols.map(([title, links]) => (
            <div key={title}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: INK,
                  marginBottom: 12,
                }}
              >
                {title}
              </div>
              {links.map((l) => (
                <a
                  key={l}
                  href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}
                  style={{
                    display: "block",
                    fontSize: 13,
                    color: MUTED,
                    textDecoration: "none",
                    marginBottom: 8,
                  }}
                >
                  {l}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 32,
            paddingTop: 20,
            borderTop: "1px solid #eef2ff",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            fontSize: 13,
            color: MUTED,
          }}
        >
          <span>© 2026 Ndreqe</span>
          <div style={{ display: "flex", gap: 10 }}>
            {socials.map(([name, src]) => (
              <a
                key={name}
                href={`#${name.toLowerCase()}`}
                aria-label={name}
                style={btn}
              >
                <img
                  src={src}
                  alt={name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    display: "block",
                    mixBlendMode: "multiply",
                  }}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
