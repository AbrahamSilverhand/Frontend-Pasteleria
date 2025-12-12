import { useEffect, useMemo, useState } from "react";
import { obtenerProductosApi } from "../services/productosApi";
import Carrito from "../components/Carrito";
import "../styles/catalogo.css";

function Catalogo({ carrito, total, agregar, eliminar, vaciarCarrito }) {
  const [productos, setProductos] = useState([]);
  const [categoria, setCategoria] = useState("Todas");
  const [error, setError] = useState("");

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await obtenerProductosApi();
        setProductos(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error(e);
        setError("No se pudieron cargar los productos.");
      }
    };
    cargar();
  }, []);

  // ✅ categorías reales desde el backend
  const categorias = useMemo(() => {
    const cats = Array.from(new Set(productos.map((p) => p.categoria).filter(Boolean)));
    return ["Todas", ...cats];
  }, [productos]);

  // ✅ filtro por categoría
  const productosFiltrados = useMemo(() => {
    if (categoria === "Todas") return productos;
    return productos.filter((p) => p.categoria === categoria);
  }, [productos, categoria]);

  return (
    <div className="catalogo-layout">
      <section className="catalogo">
        <h2 className="catalogo-titulo">Catálogo de Pasteles y Tortas</h2>

        {/* filtros */}
        <div className="catalogo-filtros">
          {categorias.map((cat) => (
            <button
              key={cat}
              className={`filtro-btn ${categoria === cat ? "activo" : ""}`}
              onClick={() => setCategoria(cat)}
              type="button"
            >
              {cat}
            </button>
          ))}
        </div>

        {error && <p style={{ color: "crimson" }}>{error}</p>}

        {/* productos */}
        <div className="productos-grid">
          {productosFiltrados.map((p) => (
            <article key={p.codigo} className="producto-card">
              <img
                className="producto-img"
                src={p.imagenUrl}
                alt={p.nombre}
                onError={(e) => {
                  e.currentTarget.src = "/img/logo.png"; // fallback
                }}
              />

              <h3 className="producto-nombre">{p.nombre}</h3>
              <p className="producto-desc">{p.descripcion}</p>

              <p className="producto-precio">
                <strong>${Number(p.precio).toLocaleString("es-CL")}</strong>
              </p>

              <p className="producto-stock">Stock: {p.stock ?? 0}</p>

              <button
                className="producto-btn"
                type="button"
                onClick={() =>
                agregar({
                idUnico: p.codigo,   // 🔥 clave para reconocer el producto
                codigo: p.codigo,    // 🔥 para el backend
                nombre: p.nombre,
                precio: p.precio,
                cantidad: 1,
                })
                }

              >
                Agregar al carrito
              </button>
            </article>
          ))}
        </div>

        {productosFiltrados.length === 0 && !error && (
          <p>No hay productos para mostrar.</p>
        )}
      </section>

      {/* carrito al lado */}
      <Carrito
        items={carrito}
        total={total}
        agregar={agregar}
        eliminar={eliminar}
        vaciarCarrito={vaciarCarrito}
      />
    </div>
  );
}

export default Catalogo;
