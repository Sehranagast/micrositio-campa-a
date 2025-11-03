import { trackEvent } from "../lib/analytics";
import useReveal from "../hooks/useReveal";

export default function Hero() {
  useReveal();
  const onPrimary = () =>
    trackEvent({
      category: "CTA",
      action: "Click",
      label: "Quiero Participar (hero)",
    });
  const onSecondary = () =>
    trackEvent({
      category: "CTA",
      action: "Click",
      label: "Ver Propuestas (hero)",
    });

  return (
    <header id="inicio" className="section">
      <div className="container hero">
        <div className="reveal">
          <div className="kicker">2025 • Cerca de la gente</div>
          <h1 className="h1">
            Ignacio Gandolfo
            <br />
            una campaña simple y concreta
          </h1>
          <p className="p">
            Micrositio rápido y medible para comunicar propuestas, sumar
            voluntariado y facilitar donaciones. Vite + React + CSS, con
            medición integrada.
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              marginTop: 16,
            }}
          >
            <a href="#participar" className="btn" onClick={onPrimary}>
              Quiero participar
            </a>
            <a href="#propuestas" className="btn ghost" onClick={onSecondary}>
              Ver propuestas
            </a>
          </div>
          <div style={{ marginTop: 14 }} className="badge">
            ✅ UTM & eventos • 🔒 Accesible • ⚡ Performance
          </div>
        </div>
        <div className="image reveal">
          <img
            alt="Actividad comunitaria"
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1600&auto=format&fit=crop"
          />
        </div>
      </div>
    </header>
  );
}
