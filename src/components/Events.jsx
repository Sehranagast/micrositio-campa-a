import { trackEvent } from "../lib/analytics";
import useReveal from "../hooks/useReveal";

const events = [
  {
    date: "28 Oct",
    time: "19:00",
    title: "Encuentro con vecinos",
    place: "Plaza Central",
  },
  {
    date: "30 Oct",
    time: "18:30",
    title: "Charla educación",
    place: "Escuela N°12",
  },
  {
    date: "02 Nov",
    time: "10:00",
    title: "Recorrida barrial",
    place: "Barrio Norte",
  },
];

export default function Events() {
  useReveal();
  return (
    <section id="eventos" className="section">
      <div className="container">
        <div className="kicker reveal">Agenda</div>
        <h2 className="h2 reveal">Próximos eventos</h2>
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
          {events.map((e, i) => (
            <article
              key={i}
              className="card reveal"
              style={{ display: "grid", gap: 8 }}
            >
              <div className="badge">
                {e.date} · {e.time}
              </div>
              <strong>{e.title}</strong>
              <span className="p">{e.place}</span>
              <a
                className="btn ghost"
                href="#participar"
                onClick={() =>
                  trackEvent({
                    category: "CTA",
                    action: "Click",
                    label: "Me anoto evento: " + e.title,
                  })
                }
              >
                Me anoto
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
