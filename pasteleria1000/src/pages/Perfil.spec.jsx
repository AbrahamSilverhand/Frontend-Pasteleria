import { render, screen, waitFor } from "@testing-library/react";
import Perfil from "./Perfil";
import apiClient from "../services/apiClient.js";

describe("Perfil", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("muestra mensaje cuando el usuario no tiene compras", async () => {
    // ✅ Simula sesión real (ajusta la key si tu sesionService usa otra)
    localStorage.setItem(
      "usuario",
      JSON.stringify({
        id: 2,
        nombre: "Admin Pastelería 1000 Sabores",
        email: "admin@pasteleria1000.cl",
        rol: "ADMIN",
      })
    );

    // ✅ Mock del GET que usa comprasService internamente
    spyOn(apiClient, "get").and.resolveTo({ data: [] });

    render(<Perfil />);

    await waitFor(() => {
      expect(screen.queryByText(/Cargando historial/i)).toBeNull();
    });

    expect(screen.getByText(/Aún no tienes compras registradas/i)).toBeInTheDocument();
  });
});
