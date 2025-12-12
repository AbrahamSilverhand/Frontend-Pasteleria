// src/services/sesionService.js

export const guardarToken = (token) => {
  localStorage.setItem("token", token);
};

export const guardarUsuario = (usuario) => {
  localStorage.setItem("usuario", JSON.stringify(usuario));
};

export const obtenerToken = () => {
  return localStorage.getItem("token");
};

export const obtenerUsuario = () => {
  const data = localStorage.getItem("usuario");
  return data ? JSON.parse(data) : null;
};

export const cerrarSesion = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
};
