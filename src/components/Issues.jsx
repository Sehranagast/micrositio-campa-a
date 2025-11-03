import useReveal from "../hooks/useReveal";

export default function Issues() {
  useReveal();
  const data = [
    {
      title: "Trabajo y Producción",
      body: "Impulsar PYMES, alivio impositivo y capacitación laboral.",
    },
    {
      title: "Seguridad",
      body: "Prevención inteligente, más presencia local y justicia cercana.",
    },
    {
      title: "Salud",
      body: "Atención primaria fortalecida y turnos más rápidos.",
    },
    {
      title: "Educación",
      body: "Infraestructura escolar y formación docente continua.",
    },
    {
      title: "Transparencia",
      body: "Datos abiertos, compras públicas claras y participación vecinal.",
    },
    {
      title: "Ambiente",
      body: "Más arbolado, reciclaje barrial y movilidad sustentable.",
    },
  ];

  return (
    <section id="propuestas" className="section">
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "end",
            gap: 16,
            marginBottom: 12,
          }}
        >
          <div className="reveal">
            <div className="kicker">Propuestas</div>
            <h2 className="h2">Un plan concreto, medible y cercano</h2>
            <p className="p">
              Seis ejes prioritarios con acciones simples de explicar y fáciles
              de seguir.
            </p>
          </div>
        </div>
        <div className="grid issues">
          {data.map((it, i) => (
            <article className="card reveal" key={i}>
              <h3 style={{ margin: "4px 0 8px", fontSize: 20 }}>{it.title}</h3>
              <p className="p" style={{ margin: 0 }}>
                {it.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
