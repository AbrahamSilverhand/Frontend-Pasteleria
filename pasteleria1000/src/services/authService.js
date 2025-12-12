// src/services/authService.js
import apiClient from "./apiClient";

// ✅ LOGIN REAL (usa tu AuthController: POST /api/auth/login)
export async function loginUsuario(email, password) {
  try {
    const res = await apiClient.post("/api/auth/login", { email, password });

    // backend retorna { token, usuario }
    return {
      ok: true,
      token: res.data.token,
      usuario: res.data.usuario,
    };
  } catch (err) {
    console.error("loginUsuario error:", err?.response?.data || err.message);
    return {
      ok: false,
      mensaje:
        err?.response?.data?.message ||
        "Credenciales incorrectas o servidor no disponible",
    };
  }
}

// ✅ REGISTRO (usa tu UsuarioController: POST /api/usuarios)
export async function registrarUsuario(datos) {
  try {
    // tu backend acepta Usuario completo y setea rol USUARIO si viene vacío
    await apiClient.post("/api/usuarios", datos);

    return { ok: true, mensaje: "Usuario registrado correctamente" };
  } catch (err) {
    console.error("registrarUsuario error:", err?.response?.data || err.message);
    return {
      ok: false,
      mensaje: err?.response?.data?.message || "No se pudo registrar el usuario",
    };
  }
}
