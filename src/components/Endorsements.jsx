import { trackEvent } from "../lib/analytics";
import useReveal from "../hooks/useReveal";

export default function Endorsements() {
  useReveal();
  const logos = [
    { name: "Centro Comercial", url: "#" },
    { name: "Club Social", url: "#" },
    { name: "Red Joven", url: "#" },
  ];
  return (
    <section className="section-tight">
      <div
        className="container grid"
        style={{ alignItems: "center", gridTemplateColumns: "1fr 1fr" }}
      >
        <div className="reveal">
          <div className="kicker">Apoyos</div>
          <h2 className="h2">Respaldos de la comunidad</h2>
          <p className="p">
            Organizaciones y referentes que acompañan esta propuesta.
          </p>
          <a
            className="btn"
            href="#faq"
            onClick={() =>
              trackEvent({
                category: "CTA",
                action: "Click",
                label: "Ver más apoyos",
              })
            }
          >
            Ver más
          </a>
        </div>
        <div
          className="grid reveal"
          style={{ gridTemplateColumns: "repeat(3,1fr)" }}
        >
          {logos.map((l, i) => (
            <div
              key={i}
              className="card"
              style={{
                aspectRatio: "4/3",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "var(--muted)" }}>{l.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
