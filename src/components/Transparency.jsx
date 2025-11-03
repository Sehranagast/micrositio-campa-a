import { useMemo, useState } from "react";
import { downloadCSV } from "../utils/csv";
import useReveal from "../hooks/useReveal";

const DEMO = [
  {
    fecha: "2025-10-01",
    tipo: "Ingreso",
    concepto: "Donación particular",
    monto: 5000,
  },
  {
    fecha: "2025-10-02",
    tipo: "Gasto",
    concepto: "Impresión folletos",
    monto: -1200,
  },
  {
    fecha: "2025-10-05",
    tipo: "Gasto",
    concepto: "Alquiler sonido",
    monto: -3500,
  },
  {
    fecha: "2025-10-08",
    tipo: "Ingreso",
    concepto: "Aporte mensual",
    monto: 8000,
  },
];

export default function Transparency() {
  useReveal();

  // estado editable (sin backend)
  const [rows, setRows] = useState(DEMO);
  const [form, setForm] = useState({
    fecha: new Date().toISOString().slice(0, 10),
    tipo: "Ingreso",
    concepto: "",
    monto: "",
  });

  const totals = useMemo(() => {
    const ingresos = rows
      .filter((x) => x.monto > 0)
      .reduce((a, b) => a + b.monto, 0);
    const gastos = rows
      .filter((x) => x.monto < 0)
      .reduce((a, b) => a + b.monto, 0);
    return { ingresos, gastos, balance: ingresos + gastos };
  }, [rows]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const addRow = (e) => {
    e.preventDefault();
    if (!form.concepto.trim()) return alert("Completá el concepto");
    if (!/\d/.test(String(form.monto)))
      return alert("Ingresá un monto numérico");
    let montoNum = Number(form.monto);
    if (!Number.isFinite(montoNum)) return alert("Monto inválido");
    // forzamos signo según tipo
    if (form.tipo === "Ingreso" && montoNum < 0) montoNum = Math.abs(montoNum);
    if (form.tipo === "Gasto" && montoNum > 0) montoNum = -Math.abs(montoNum);

    const nueva = {
      fecha: form.fecha,
      tipo: form.tipo,
      concepto: form.concepto.trim(),
      monto: montoNum,
    };
    setRows((prev) => [...prev, nueva]);
    setForm({
      fecha: new Date().toISOString().slice(0, 10),
      tipo: form.tipo,
      concepto: "",
      monto: "",
    });
  };

  const delRow = (idx) => setRows((prev) => prev.filter((_, i) => i !== idx));
  const resetDemo = () => setRows(DEMO);
  const exportCSV = () => downloadCSV("transparencia.csv", rows);

  return (
    <section id="transparencia" className="section">
      <div className="container">
        <div className="reveal">
          <div className="kicker">Transparencia</div>
          <h2 className="h2">Ingresos y gastos</h2>
          <p className="p">
            Datos <strong>demo</strong> sin backend. Podés agregar o borrar
            filas y exportar CSV.
          </p>
        </div>

        {/* formulario de alta */}
        <form
          onSubmit={addRow}
          className="card reveal"
          style={{ display: "grid", gap: 12, marginBottom: 16 }}
        >
          <div
            style={{
              display: "grid",
              gap: 12,
              gridTemplateColumns: "140px 160px 1fr 160px",
            }}
          >
            <label style={{ display: "grid", gap: 6 }}>
              <span className="kicker">Fecha</span>
              <input
                required
                name="fecha"
                type="date"
                value={form.fecha}
                onChange={onChange}
                style={inputStyle}
              />
            </label>
            <label style={{ display: "grid", gap: 6 }}>
              <span className="kicker">Tipo</span>
              <select
                name="tipo"
                value={form.tipo}
                onChange={onChange}
                style={inputStyle}
              >
                <option>Ingreso</option>
                <option>Gasto</option>
              </select>
            </label>
            <label style={{ display: "grid", gap: 6 }}>
              <span className="kicker">Concepto</span>
              <input
                required
                name="concepto"
                placeholder="Ej: Aporte mensual"
                value={form.concepto}
                onChange={onChange}
                style={inputStyle}
              />
            </label>
            <label style={{ display: "grid", gap: 6 }}>
              <span className="kicker">Monto (ARS)</span>
              <input
                required
                name="monto"
                type="number"
                step="0.01"
                placeholder="0"
                value={form.monto}
                onChange={onChange}
                style={inputStyle}
              />
            </label>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button className="btn" type="submit">
              + Agregar movimiento
            </button>
            <button className="btn ghost" type="button" onClick={resetDemo}>
              ↺ Reset demo
            </button>
            <button className="btn ghost" type="button" onClick={exportCSV}>
              Exportar CSV
            </button>
          </div>
        </form>

        {/* tabla */}
        <div className="card reveal" style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left", padding: "10px" }}>Fecha</th>
                <th style={{ textAlign: "left", padding: "10px" }}>Tipo</th>
                <th style={{ textAlign: "left", padding: "10px" }}>Concepto</th>
                <th style={{ textAlign: "right", padding: "10px" }}>
                  Monto (ARS)
                </th>
                <th style={{ textAlign: "right", padding: "10px" }}>
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x, idx) => (
                <tr key={idx} style={{ borderTop: "1px solid #ffffff18" }}>
                  <td style={{ padding: "10px" }}>{x.fecha}</td>
                  <td style={{ padding: "10px" }}>{x.tipo}</td>
                  <td style={{ padding: "10px" }}>{x.concepto}</td>
                  <td
                    style={{
                      padding: "10px",
                      textAlign: "right",
                      color: x.monto < 0 ? "var(--danger)" : "var(--ok)",
                    }}
                  >
                    {x.monto.toLocaleString("es-AR")}
                  </td>
                  <td style={{ padding: "10px", textAlign: "right" }}>
                    <button
                      className="btn ghost"
                      onClick={() => delRow(idx)}
                      title="Eliminar"
                    >
                      🗑
                    </button>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="p" style={{ padding: "10px" }}>
                    Sin movimientos todavía.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* totales */}
        <div
          className="grid reveal"
          style={{ gridTemplateColumns: "repeat(3, 1fr)", marginTop: 16 }}
        >
          <div className="card">
            <strong>Ingresos</strong>
            <div className="p" style={{ marginTop: 6 }}>
              ARS {totals.ingresos.toLocaleString("es-AR")}
            </div>
          </div>
          <div className="card">
            <strong>Gastos</strong>
            <div className="p" style={{ marginTop: 6 }}>
              ARS {Math.abs(totals.gastos).toLocaleString("es-AR")}
            </div>
          </div>
          <div className="card">
            <strong>Balance</strong>
            <div className="p" style={{ marginTop: 6 }}>
              ARS {totals.balance.toLocaleString("es-AR")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const inputStyle = {
  background: "var(--bg-soft)",
  color: "var(--text)",
  border: "1px solid #ffffff22",
  borderRadius: 12,
  padding: "10px 12px",
  outline: "none",
};
