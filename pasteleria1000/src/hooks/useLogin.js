// src/hooks/useLogin.js
import { useState } from "react";
import { registrarUsuario, loginUsuario } from "../services/authService";
import { guardarToken, guardarUsuario } from "../services/sesionService";
import { useNavigate } from "react-router-dom";

export function useLogin() {
  const navigate = useNavigate();

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [formRegistro, setFormRegistro] = useState({
    nombre: "",
    email: "",
    edad: "",
    password: "",
    preferencias: "",
  });

  const actualizarRegistro = (campo, valor) => {
    setFormRegistro((prev) => ({
      ...prev,
      [campo]: valor,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const resultado = await loginUsuario(loginEmail, loginPassword);

      if (!resultado.ok) {
        alert(resultado.mensaje || "Error al iniciar sesión");
        return;
      }

      const { token, usuario } = resultado;

      guardarToken(token);
      guardarUsuario(usuario);

      // ✅ redirige donde corresponde
      if (usuario.rol === "ADMIN") navigate("/admin");
      else navigate("/catalogo"); // mejor que /perfil para comprar
    } catch (err) {
      console.error(err);
      alert("Error al iniciar sesión");
    }
  };

  const handleRegistro = async (e) => {
    e.preventDefault();

    try {
      // 1) Crear usuario
      const resultado = await registrarUsuario(formRegistro);

      if (!resultado.ok) {
        alert(resultado.mensaje || "Error al registrar");
        return;
      }

      // 2) Login automático con el mismo email/password
      const login = await loginUsuario(formRegistro.email, formRegistro.password);

      if (!login.ok) {
        alert("Usuario creado, pero no se pudo iniciar sesión automáticamente. Inicia sesión manualmente.");
        return;
      }

      const { token, usuario } = login;
      guardarToken(token);
      guardarUsuario(usuario);

      alert("✅ Cuenta creada e iniciada sesión correctamente");

      // 3) limpiar form
      setFormRegistro({
        nombre: "",
        email: "",
        edad: "",
        password: "",
        preferencias: "",
      });

      // 4) enviar al catálogo para comprar
      navigate("/catalogo");
    } catch (err) {
      console.error(err);
      alert("Error al registrar");
    }
  };

  return {
    loginEmail,
    setLoginEmail,
    loginPassword,
    setLoginPassword,
    handleLogin,
    formRegistro,
    actualizarRegistro,
    handleRegistro,
  };
}
