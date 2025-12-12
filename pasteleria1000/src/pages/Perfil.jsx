// src/pages/Perfil.jsx
import { useEffect, useMemo, useState } from "react";
import { obtenerUsuario } from "../services/sesionService";
import { obtenerComprasUsuario } from "../services/comprasService";
import "../styles/perfil.css";

function formatearCLP(valor) {
  return `$${Number(valor || 0).toLocaleString("es-CL")}`;
}

function intentarParsearDetalle(detalle) {
  if (!detalle) return null;

  // Si ya viene como objeto/array
  if (typeof detalle === "object") return detalle;

  // Si viene como string, intentamos parsear JSON (1-2 veces por si viene doble serializado)
  if (typeof detalle === "string") {
    let txt = detalle.trim();
    if (!txt) return null;

    for (let i = 0; i < 2; i++) {
      try {
        const parsed = JSON.parse(txt);
        if (typeof parsed === "string") {
          txt = parsed;
        } else {
          return parsed;
        }
      } catch {
        break;
      }
    }
  }

  return null;
}

function Perfil() {
  const usuario = useMemo(() => obtenerUsuario(), []);
  const [compras, setCompras] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargar = async () => {
      try {
        setCargando(true);
        setError("");

        if (!usuario?.id) {
          setCompras([]);
          setError("No hay usuario logueado.");
          return;
        }

        const data = await obtenerComprasUsuario(usuario.id);

        // Soporta: []  |  {compras: []}  |  {data: []}
        const lista = Array.isArray(data)
          ? data
          : Array.isArray(data?.compras)
          ? data.compras
          : Array.isArray(data?.data)
          ? data.data
          : [];

        setCompras(lista);
      } catch (e) {
        console.error("Error cargando compras:", e);
        setCompras([]);
        setError("No se pudo cargar el historial de compras.");
      } finally {
        setCargando(false);
      }
    };

    cargar();
  }, [usuario?.id]);

  return (
    <main className="perfil">
      <h2 className="perfil-titulo">Perfil del Cliente</h2>

      {usuario ? (
        <section className="perfil-card">
          <p>
            <strong>Nombre:</strong> {usuario.nombre}
          </p>
          <p>
            <strong>Email:</strong> {usuario.email}
          </p>
          {usuario.edad != null && (
            <p>
              <strong>Edad:</strong> {usuario.edad}
            </p>
          )}
          {usuario.preferencias && (
            <p>
              <strong>Preferencias:</strong> {usuario.preferencias}
            </p>
          )}
        </section>
      ) : (
        <p>No has iniciado sesión.</p>
      )}

      <h3 className="perfil-subtitulo">Historial de compras</h3>

      {cargando && <p>Cargando historial...</p>}
      {!cargando && error && <p style={{ color: "crimson" }}>{error}</p>}

      {!cargando && !error && compras.length === 0 && (
        <p>Aún no tienes compras registradas.</p>
      )}

      {!cargando && !error && compras.length > 0 && (
        <div className="perfil-tabla-wrap">
          <table className="perfil-tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Fecha</th>
                <th>Total</th>
                <th>Pedido</th>
              </tr>
            </thead>

            <tbody>
              {compras.map((c) => {
                const fechaRaw = c.fecha ?? c.fechaVenta ?? c.createdAt ?? c.fechaCreacion;
                const totalRaw = c.total ?? c.montoTotal ?? c.totalVenta ?? c.totalCompra;

                // Caso A: backend típico -> c.detalles (array)
                const detallesArray = Array.isArray(c.detalles) ? c.detalles : null;

                // Caso B: detalle string / JSON string
                const parsed = intentarParsearDetalle(c.detalle);

                return (
                  <tr key={c.id ?? `${fechaRaw}-${totalRaw}`}>
                    <td>{c.id ?? "-"}</td>

                    <td>
                      {fechaRaw ? new Date(fechaRaw).toLocaleString("es-CL") : "-"}
                    </td>

                    <td>{formatearCLP(totalRaw)}</td>

                    <td style={{ whiteSpace: "pre-line" }}>
                      {/* 1) Si vienen detalles desde backend */}
                      {detallesArray && detallesArray.length > 0 ? (
                        detallesArray.map((d) => (
                          <div key={d.id ?? `${d?.producto?.id}-${d?.cantidad}`}>
                            • {d?.producto?.nombre ?? d?.producto?.nombreProducto ?? "Producto"}{" "}
                            x{d?.cantidad ?? 1}
                            {d?.precioUnitario != null
                              ? ` (${formatearCLP(d.precioUnitario)})`
                              : ""}
                          </div>
                        ))
                      ) : /* 2) Si detalle es JSON (array de items) */ Array.isArray(parsed) ? (
                        parsed.map((it, idx) => (
                          <div key={idx}>
                            • {it.nombreProducto || it.nombre || "Producto"} x{it.cantidad ?? 1}
                            {it.precioUnitario != null
                              ? ` (${formatearCLP(it.precioUnitario)})`
                              : ""}
                          </div>
                        ))
                      ) : (
                        // 3) Si no es JSON, lo mostramos tal cual
                        c.detalle || "(sin detalle)"
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default Perfil;
