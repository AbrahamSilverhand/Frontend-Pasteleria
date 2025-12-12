// src/components/Header.jsx
import { Link, useNavigate } from "react-router-dom";
import "../styles/styles.css";
import { obtenerUsuario, cerrarSesion } from "../services/sesionService";

function Header() {
  const navigate = useNavigate();
  const usuario = obtenerUsuario(); // lee desde localStorage

  const handleLogout = () => {
    cerrarSesion();
    navigate("/login");
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-left">
          <Link to="/" className="brand">
            {/* Cambia esta imagen por tu logo real en /public/img */}
            <img
              src="/img/logo.png"
              width="80"
              height="80"
              alt="Pastelería 1000 Sabores"
              className="brand-logo-img"
            />
            <div className="brand-text">
              <span className="brand-title">Pastelería 1000 Sabores</span>
              <span className="brand-subtitle">
                Tortas, pasteles y dulces artesanales
              </span>
            </div>
          </Link>
        </div>

        <nav className="acciones">
          {/* visibles para todos */}
          <Link to="/">Inicio</Link>
          <Link to="/catalogo">Catálogo</Link>

          {/* Enlace al carrito (el carrito está en el catálogo) */}
          <Link to="/catalogo#carrito">Carrito</Link>

          {/* si NO hay usuario logueado */}
          {!usuario && (
            <>
              <Link to="/login#registro">Registro</Link>
              <Link to="/login#login">Iniciar sesión</Link>
            </>
          )}

          {/* si hay usuario logueado */}
          {usuario && (
            <>
              <Link to="/perfil">Perfil</Link>

              {/* Si quieres mantener el panel admin, lo dejamos */}
              {usuario.rol === "ADMIN" && <Link to="/admin">Panel Admin</Link>}

              <button
                type="button"
                className="btn-cerrar-sesion"
                onClick={handleLogout}
              >
                Cerrar sesión
              </button>
            </>
          )}
        </nav>
      </header>

      <div className="mensaje-top">
        <p>
          Repostería artesanal desde 2005 |{" "}
          <strong>Envíos en Santiago y retiro en tienda</strong>
        </p>
      </div>
    </>
  );
}

export default Header;
