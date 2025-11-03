import { trackEvent } from "../lib/analytics";

export default function Footer() {
  return (
    <footer className="footer">
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <span>© 2025 • Ignacio Gandolfo</span>
        <div style={{ display: "flex", gap: 12 }}>
          <a
            className="badge"
            href="#"
            onClick={() =>
              trackEvent({ category: "Nav", action: "Click", label: "Redes" })
            }
          >
            Redes
          </a>
          <a
            className="badge"
            href="#"
            onClick={() =>
              trackEvent({
                category: "Nav",
                action: "Click",
                label: "Terminos",
              })
            }
          >
            Términos
          </a>
          <a
            className="badge"
            href="#"
            onClick={() =>
              trackEvent({
                category: "Nav",
                action: "Click",
                label: "Privacidad",
              })
            }
          >
            Privacidad
          </a>
        </div>
      </div>
    </footer>
  );
}
