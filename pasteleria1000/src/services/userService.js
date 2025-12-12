// src/services/usuarioService.js
import apiClient from "./apiClient";

export async function obtenerPerfil(idUsuario) {
  const res = await apiClient.get(`/api/usuarios/${idUsuario}`);
  return res.data;
}
