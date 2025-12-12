// src/components/ProductoCard.jsx
function ProductoCard({ producto, agregar }) {
  const { codigo, nombre, descripcion, imagen, precioTexto, stock } = producto;
  const sinStock = typeof stock === "number" && stock <= 0;

  return (
    <div className="producto-card">
      <div className="producto-img-wrapper">
        <img src={imagen} alt={nombre} />
      </div>

      <div className="info">
        <h4 className="producto-nombre">{nombre}</h4>

        <p className="producto-descripcion">{descripcion}</p>

        <p className="producto-precio">
          <strong>Precio:</strong> {precioTexto}
        </p>

        <p className="producto-stock">
          <strong>Stock:</strong>{" "}
          {sinStock ? (
            <span className="stock-sin">Sin stock</span>
          ) : (
            <span className="stock-ok">{stock}</span>
          )}
        </p>

        <button
          className="btn-agregar"
          onClick={() => agregar(producto)}
          disabled={sinStock}
        >
          {sinStock ? "No disponible" : "Agregar al carrito"}
        </button>
      </div>
    </div>
  );
}

export default ProductoCard;
