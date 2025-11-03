import { useEffect, useState } from "react";

export default function Nav() {
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const handler = () => {
      const sections = [
        "inicio",
        "propuestas",
        "transparencia",
        "eventos",
        "faq",
        "participar",
      ];
      const found = sections.findLast((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const top = el.getBoundingClientRect().top;
        return top <= window.innerHeight * 0.33;
      });
      if (found) setActive(found);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const goto = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const Link = ({ id, children }) => (
    <a
      onClick={(e) => {
        e.preventDefault();
        goto(id);
      }}
      className={active === id ? "active" : ""}
      href={`#${id}`}
    >
      {children}
    </a>
  );

  return (
    <nav className="nav">
      <div className="container bar">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="badge">Micrositio</span>
          <strong>Ignacio Gandolfo 2025</strong>
        </div>
        <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
          <Link id="inicio">Inicio</Link>
          <Link id="propuestas">Propuestas</Link>
          <Link id="transparencia">Transparencia</Link>
          <Link id="eventos">Eventos</Link>
          <Link id="faq">FAQ</Link>
          <Link id="participar">Participar</Link>
        </div>
      </div>
    </nav>
  );
}
