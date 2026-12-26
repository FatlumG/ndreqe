import searchIcon from "../assets/icons/search.svg";

const INDIGO = "var(--color-indigo, #4f46e5)";
const INK = "var(--color-ink, #1e1b4b)";

export default function PageIntro({
  title = "Gjej mjeshtrin e duhur",
  subtitle = "Mjeshtër të verifikuar me çmime të qarta dhe vlerësime të vërteta.",
  filters,
  setFilters,
  onSearch,
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch?.(filters?.search ?? "");
  };

  return (
    <section
      style={{
        background: "linear-gradient(180deg, #eef2ff, #f5f7ff)",
        borderBottom: "1px solid rgba(79, 70, 229, 0.08)",
        padding: "36px 16px",
      }}
    >
      <div
        style={{
          maxWidth: "var(--container-width, 1200px)",
          margin: "0 auto",
        }}
      >
        <p style={{ margin: 0, fontSize: 13, color: "#64748b" }}>
          Ballina / <b style={{ color: INK }}>Mjeshtrit</b>
        </p>

        <h1
          style={{
            margin: "10px 0 6px",
            fontSize: "clamp(28px, 4vw, 42px)",
            fontWeight: 800,
            color: INK,
          }}
        >
          {title}
        </h1>

        <p style={{ margin: 0, fontSize: 15, color: "#475569" }}>{subtitle}</p>

        <form
          onSubmit={handleSubmit}
          style={{
            marginTop: 22,
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "#fff",
            borderRadius: 9999,
            padding: "6px 6px 6px 20px",
            boxShadow: "0 8px 24px rgba(30, 27, 75, 0.06)",
          }}
        >
          <img
            src={searchIcon}
            alt=""
            aria-hidden="true"
            style={{
              width: 18,
              height: 18,
              flexShrink: 0,
              objectFit: "contain",
            }}
          />

          <input
            type="search"
            value={filters?.search ?? ""}
            onChange={(event) =>
              setFilters?.((prev) => ({ ...prev, search: event.target.value }))
            }
            placeholder="Kërko sipas emrit ose shërbimit"
            style={{
              flex: 1,
              minWidth: 0,
              border: "none",
              outline: "none",
              background: "transparent",
              fontSize: 14,
              color: INK,
            }}
          />

          <button
            type="submit"
            style={{
              background: INDIGO,
              color: "#fff",
              border: "none",
              borderRadius: 9999,
              padding: "10px 26px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Kërko
          </button>
        </form>
      </div>
    </section>
  );
}
