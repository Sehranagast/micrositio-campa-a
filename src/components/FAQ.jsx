import useReveal from "../hooks/useReveal";

export default function FAQ() {
  useReveal();
  const qa = [
    {
      q: "¿Cómo se financia la campaña?",
      a: "Con pequeños aportes transparentes. Publicaremos informes mensuales de gastos y donaciones.",
    },
    {
      q: "¿Cómo me sumo como voluntario/a?",
      a: "Desde el botón WhatsApp o Email en la sección Participar.",
    },
    {
      q: "¿Dónde veo las propuestas completas?",
      a: "En la sección Propuestas y en nuestras redes oficiales.",
    },
  ];
  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="kicker reveal">FAQ</div>
        <h2 className="h2 reveal">Preguntas frecuentes</h2>
        <div className="grid">
          {qa.map((x, i) => (
            <details key={i} className="card reveal">
              <summary style={{ cursor: "pointer" }}>
                <strong>{x.q}</strong>
              </summary>
              <p className="p" style={{ marginTop: 8 }}>
                {x.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
