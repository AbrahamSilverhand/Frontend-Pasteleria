import apiClient from "./apiClient";

export async function obtenerProductosApi() {
  const res = await apiClient.get("/api/productos");
  return res.data;
}
