// src/pages/Admin.jsx
import { useEffect, useState } from "react";
import "../styles/admin.css";

import {
  obtenerUsuariosAdmin,
  obtenerComprasUsuarioAdmin,
  actualizarRolUsuarioAdmin,
  eliminarUsuarioAdmin,
} from "../services/adminService";

function Admin() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [compras, setCompras] = useState([]);
  const [cargandoCompras, setCargandoCompras] = useState(false);

  const cargarUsuarios = async () => {
    try {
      setCargando(true);
      setError("");
      const res = await obtenerUsuariosAdmin();

      if (!res?.ok) {
        setError(res?.mensaje || "No se pudieron cargar usuarios.");
        setUsuarios([]);
        return;
      }
      setUsuarios(res.usuarios || []);
    } catch (e) {
      console.error(e);
      setError("Error cargando usuarios.");
      setUsuarios([]);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const verCompras = async (u) => {
    try {
      setUsuarioSeleccionado(u);
      setCargandoCompras(true);
      setCompras([]);

      const res = await obtenerComprasUsuarioAdmin(u.id);
      if (!res?.ok) {
        setCompras([]);
        return;
      }
      setCompras(res.compras || []);
    } catch (e) {
      console.error(e);
      setCompras([]);
    } finally {
      setCargandoCompras(false);
    }
  };

  const cambiarRol = async (u, rolNuevo) => {
    const res = await actualizarRolUsuarioAdmin(u.id, rolNuevo);
    if (!res?.ok) {
      alert(res?.mensaje || "No se pudo actualizar el rol");
      return;
    }
    await cargarUsuarios();
  };

  const eliminar = async (u) => {
    const ok = confirm(`¿Eliminar usuario ${u.email}?`);
    if (!ok) return;

    const res = await eliminarUsuarioAdmin(u.id);
    if (!res?.ok) {
      alert(res?.mensaje || "No se pudo eliminar");
      return;
    }

    // Si estaba seleccionado, limpiamos panel derecho
    if (usuarioSeleccionado?.id === u.id) {
      setUsuarioSeleccionado(null);
      setCompras([]);
    }

    await cargarUsuarios();
  };

  return (
    <main className="admin">
      <h2>Panel de Administración</h2>

      {cargando && <p>Cargando usuarios...</p>}
      {!cargando && error && <p style={{ color: "crimson" }}>{error}</p>}

      {!cargando && !error && (
        <div className="admin-grid" style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px" }}>
          {/* Tabla usuarios */}
          <section>
            <h3>Usuarios</h3>
            {usuarios.length === 0 ? (
              <p>No hay usuarios.</p>
            ) : (
              <table className="admin-table" style={{ width: "100%" }}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Rol</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.map((u) => (
                    <tr key={u.id}>
                      <td>{u.id}</td>
                      <td>{u.nombre}</td>
                      <td>{u.email}</td>
                      <td>
                        <select
                          value={u.rol || "USUARIO"}
                          onChange={(e) => cambiarRol(u, e.target.value)}
                        >
                          <option value="USUARIO">USUARIO</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>
                      </td>
                      <td>
                        <button type="button" onClick={() => verCompras(u)}>
                          Ver compras
                        </button>{" "}
                        <button type="button" onClick={() => eliminar(u)} style={{ color: "crimson" }}>
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          {/* Compras usuario */}
          <section>
            <h3>Compras</h3>
            {!usuarioSeleccionado ? (
              <p>Selecciona un usuario para ver sus compras.</p>
            ) : (
              <>
                <p>
                  <b>{usuarioSeleccionado.nombre}</b>
                  <br />
                  <small>{usuarioSeleccionado.email}</small>
                </p>

                {cargandoCompras && <p>Cargando compras...</p>}
                {!cargandoCompras && compras.length === 0 && <p>Este usuario no tiene compras.</p>}

                {!cargandoCompras && compras.length > 0 && (
                  <ul>
                    {compras.map((c) => (
                      <li key={c.id}>
                        <b>ID:</b> {c.id} — <b>Total:</b> ${Number(c.total || 0).toLocaleString("es-CL")}
                        <br />
                        <small>{c.fecha ? new Date(c.fecha).toLocaleString("es-CL") : ""}</small>
                      </li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}

export default Admin;
