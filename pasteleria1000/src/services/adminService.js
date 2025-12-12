// src/services/adminService.js
import apiClient from "./apiClient";

// ✅ Obtener todos los usuarios (admin)
export async function obtenerUsuariosAdmin() {
  try {
    const res = await apiClient.get("/api/admin/usuarios");
    return { ok: true, usuarios: res.data };
  } catch (err) {
    console.error("obtenerUsuariosAdmin error:", err?.response?.data || err.message);
    return {
      ok: false,
      mensaje:
        err?.response?.data?.message ||
        "No se pudieron obtener los usuarios (servidor no disponible o sin permisos)",
    };
  }
}

// ✅ Obtener compras de un usuario (admin)
export async function obtenerComprasUsuarioAdmin(idUsuario) {
  try {
    const res = await apiClient.get(`/api/admin/usuarios/${idUsuario}/compras`);
    return { ok: true, compras: res.data };
  } catch (err) {
    console.error("obtenerComprasUsuarioAdmin error:", err?.response?.data || err.message);
    return { ok: false, mensaje: err?.response?.data?.message || "No se pudieron obtener las compras" };
  }
}

// ✅ Cambiar rol
export async function actualizarRolUsuarioAdmin(idUsuario, rol) {
  try {
    const res = await apiClient.put(`/api/admin/usuarios/${idUsuario}/rol`, { rol });
    return { ok: true, usuario: res.data };
  } catch (err) {
    console.error("actualizarRolUsuarioAdmin error:", err?.response?.data || err.message);
    return { ok: false, mensaje: err?.response?.data?.message || "No se pudo actualizar el rol" };
  }
}

// ✅ Cambiar password
export async function actualizarPasswordUsuarioAdmin(idUsuario, password) {
  try {
    const res = await apiClient.put(`/api/admin/usuarios/${idUsuario}/password`, { password });
    return { ok: true, usuario: res.data };
  } catch (err) {
    console.error("actualizarPasswordUsuarioAdmin error:", err?.response?.data || err.message);
    return { ok: false, mensaje: err?.response?.data?.message || "No se pudo actualizar la contraseña" };
  }
}

// ✅ Actualizar datos básicos (nombre/email)
export async function actualizarDatosBasicosAdmin(idUsuario, nombre, email) {
  try {
    const res = await apiClient.put(`/api/admin/usuarios/${idUsuario}/datos`, { nombre, email });
    return { ok: true, usuario: res.data };
  } catch (err) {
    console.error("actualizarDatosBasicosAdmin error:", err?.response?.data || err.message);
    return { ok: false, mensaje: err?.response?.data?.message || "No se pudieron actualizar los datos" };
  }
}

// ✅ Eliminar usuario
export async function eliminarUsuarioAdmin(idUsuario) {
  try {
    await apiClient.delete(`/api/admin/usuarios/${idUsuario}`);
    return { ok: true };
  } catch (err) {
    console.error("eliminarUsuarioAdmin error:", err?.response?.data || err.message);
    return { ok: false, mensaje: err?.response?.data?.message || "No se pudo eliminar el usuario" };
  }
}
