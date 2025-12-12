// src/App.jsx
import { Routes, Route } from "react-router-dom";
import { useMemo, useState } from "react";

import Header from "./components/Header";
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import Login from "./pages/Login";
import Perfil from "./pages/Perfil";
import Eventos from "./pages/Eventos";
import Admin from "./pages/Admin";

import RutaProtegida from "./components/RutaProtegida";
import RutaAdmin from "./components/RutaAdmin";

function App() {
  const [carrito, setCarrito] = useState([]);

  const agregar = (producto) => {
    setCarrito((prev) => {
      const key = producto.idUnico ?? producto.codigo ?? producto.id ?? producto.nombre;
      const existe = prev.find((p) => (p.idUnico ?? p.codigo ?? p.id ?? p.nombre) === key);

      if (existe) {
        return prev.map((p) => {
          const k = p.idUnico ?? p.codigo ?? p.id ?? p.nombre;
          return k === key ? { ...p, cantidad: (p.cantidad ?? 1) + 1 } : p;
        });
      }

      return [
        ...prev,
        {
          ...producto,
          idUnico: key,
          cantidad: 1,
        },
      ];
    });
  };

  const eliminar = (producto) => {
    setCarrito((prev) => {
      const key = producto.idUnico ?? producto.codigo ?? producto.id ?? producto.nombre;
      const existe = prev.find((p) => (p.idUnico ?? p.codigo ?? p.id ?? p.nombre) === key);
      if (!existe) return prev;

      if ((existe.cantidad ?? 1) <= 1) {
        return prev.filter((p) => (p.idUnico ?? p.codigo ?? p.id ?? p.nombre) !== key);
      }

      return prev.map((p) => {
        const k = p.idUnico ?? p.codigo ?? p.id ?? p.nombre;
        return k === key ? { ...p, cantidad: (p.cantidad ?? 1) - 1 } : p;
      });
    });
  };

  const vaciarCarrito = () => setCarrito([]);

  const total = useMemo(() => {
    return carrito.reduce(
      (acc, item) => acc + (item.precio ?? 0) * (item.cantidad ?? 1),
      0
    );
  }, [carrito]);

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        {/* ✅ Catalogo con carrito funcional */}
        <Route
          path="/catalogo"
          element={
            <Catalogo
              carrito={carrito}
              total={total}
              agregar={agregar}
              eliminar={eliminar}
              vaciarCarrito={vaciarCarrito}
            />
          }
        />

        <Route path="/eventos" element={<Eventos />} />
        <Route path="/login" element={<Login />} />

        {/* Perfil usuario normal */}
        <Route
          path="/perfil"
          element={
            <RutaProtegida>
              <Perfil />
            </RutaProtegida>
          }
        />

        {/* Panel exclusivo ADMIN */}
       <Route
          path="/admin"
          element={
            <RutaAdmin>
              <Admin />
            </RutaAdmin>
          }
        />

      </Routes>
    </>
  );
}

export default App;
