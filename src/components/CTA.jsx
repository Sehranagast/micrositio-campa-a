import { trackEvent } from "../lib/analytics";
import useReveal from "../hooks/useReveal";

export default function CTA() {
  useReveal();
  const click = (label) => () =>
    trackEvent({ category: "CTA", action: "Click", label });

  const telAR = "5491100000000"; // DEMO: número ficticio para pruebas
  const waText = encodeURIComponent(
    "¡Hola! Quiero sumarme a la campaña. Mi nombre es ___ y puedo ayudar en ___"
  );

  return (
    <section id="participar" className="section">
      <div
        className="container card reveal"
        style={{ display: "grid", gap: 18 }}
      >
        <div>
          <div className="kicker">Sumate</div>
          <h2 className="h2">Tu aporte hace la diferencia</h2>
          <p className="p">
            Podés colaborar difundiendo, siendo fiscal, aportando ideas o con
            una donación responsable.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <a
            className="btn"
            href={`https://wa.me/${telAR}?text=${waText}`}
            target="_blank"
            rel="noreferrer"
            onClick={click("WhatsApp Voluntariado")}
          >
            WhatsApp
          </a>
          <a
            className="btn"
            href="mailto:demo@ignaciogandolfo.ar?subject=Quiero%20participar"
            onClick={click("Email Voluntariado")}
          >
            Email
          </a>
          <a
            className="btn ghost"
            href="https://mpago.la/PRUEBA-XXXX"
            target="_blank"
            rel="noreferrer"
            onClick={click("Donar (MercadoPago)")}
          >
            Donar
          </a>
          <a className="btn ghost" href="#faq" onClick={click("Ver FAQ")}>
            Preguntas frecuentes
          </a>
        </div>
      </div>
    </section>
  );
}
