import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import RutaAdmin from "./RutaAdmin";

describe("RutaAdmin", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("redirige si el usuario NO es admin", async () => {
    localStorage.setItem(
      "usuario",
      JSON.stringify({
        id: 2,
        nombre: "Usuario Normal",
        email: "user@demo.cl",
        rol: "USUARIO",
      })
    );

    render(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route path="/perfil" element={<div>Página Perfil</div>} />
          <Route
            path="/admin"
            element={
              <RutaAdmin>
                <div>Página Admin</div>
              </RutaAdmin>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(await screen.findByText("Página Perfil")).toBeInTheDocument();
  });

  it("permite acceso si el usuario ES admin", async () => {
    localStorage.setItem(
      "usuario",
      JSON.stringify({
        id: 1,
        nombre: "Admin",
        email: "admin@pasteleria1000.cl",
        rol: "ADMIN",
      })
    );

    render(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route path="/perfil" element={<div>Página Perfil</div>} />
          <Route
            path="/admin"
            element={
              <RutaAdmin>
                <div>Página Admin</div>
              </RutaAdmin>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(await screen.findByText("Página Admin")).toBeInTheDocument();
  });
});
