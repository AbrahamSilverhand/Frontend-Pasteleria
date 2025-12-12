// src/services/comprasService.js
import apiClient from "./apiClient";

export async function registrarCompra(idUsuario, compraRequest) {
  const res = await apiClient.post(`/api/compras/usuario/${idUsuario}`, compraRequest);
  return res.data;
}

export async function obtenerComprasUsuario(idUsuario) {
  const res = await apiClient.get(`/api/compras/usuario/${idUsuario}`);
  return res.data;
}
