// src/pages/Home.jsx
import { Link } from "react-router-dom";
import "../styles/styles.css";

function Home() {
  return (
    <>
      {/* Hero principal */}
      <section className="hero">
        <div className="hero-text">
          <h1>Bienvenido a Pastelería 1000 Sabores</h1>
          <p>
            Nos apasiona la repostería desde hace más de 20 años. Elaboramos
            tortas, pasteles y postres artesanales con ingredientes frescos y
            mucho cariño, para acompañar tus mejores momentos.
          </p>
          <div className="hero-actions">
            <Link to="/catalogo" className="btn btn-primary">
              Ver catálogo
            </Link>
            <Link to="/login#registro" className="btn btn-secondary">
              Crear cuenta
            </Link>
          </div>
        </div>

        {/* Imagen de la pareja cocinando */}
        <div className="hero-image-wrapper">
          <img
            className="hero-image"
            src="/img/pareja-cocinando.png"  // ✅ Ruta correcta desde la carpeta public
            alt="Pastelera decorando una torta"
          />
        </div>
      </section>

      {/* Sección Nosotros */}
      <section className="section">
        <article className="section-card">
          <h2>Sobre nosotros</h2>
          <p>
            1000 Sabores nació como un pequeño taller familiar y hoy se ha
            convertido en una pastelería de referencia para celebraciones,
            cumpleaños y eventos especiales. Cada receta está inspirada en la
            tradición y adaptada a los gustos actuales.
          </p>
        </article>
      </section>

      {/* Misión y visión */}
      <section className="section section-columns">
        <article className="section-card">
          <h3>Misión</h3>
          <p>
            Endulzar los momentos importantes de nuestros clientes con productos
            de pastelería de alta calidad, un servicio cercano y una experiencia
            cálida desde el pedido hasta la entrega.
          </p>
        </article>
        <article className="section-card">
          <h3>Visión</h3>
          <p>
            Ser la pastelería preferida de la comuna, reconocida por sus
            recetas artesanales, atención personalizada y compromiso con la
            frescura de cada producto.
          </p>
        </article>
      </section>

      {/* Tips de repostería */}
      <section className="section">
        <h2 className="section-title">Tips de repostería y comunidad</h2>
        <div className="comunidad-container">
          <article className="comunidad-card">
            <h3>🧁 Decoración básica</h3>
            <p>
              Aprende trucos simples para decorar cupcakes y tortas en casa con
              manga pastelera, boquillas y glasé.
            </p>
            <a href="#">Ver consejos</a>
          </article>

          <article className="comunidad-card">
            <h3>🍰 Recetas clásicas</h3>
            <p>
              Queques, tortas de tres leches, kuchen y más. Comparte y descubre
              recetas tradicionales para toda la familia.
            </p>
            <a href="#">Ver recetas</a>
          </article>

          <article className="comunidad-card">
            <h3>📸 Comparte tu celebración</h3>
            <p>
              Envíanos fotos de tus celebraciones con nuestros productos y
              participa por descuentos y sorpresas.
            </p>
            <a href="#">Unirme a la comunidad</a>
          </article>
        </div>
      </section>

      {/* Contacto */}
      <section className="section contacto">
        <h2>¿Tienes un pedido especial?</h2>
        <p>Escríbenos para cotizar tortas personalizadas y banquetería dulce.</p>
        <a
          href="https://wa.me/56912345678"
          target="_blank"
          rel="noopener noreferrer"
        >
          Contactar por WhatsApp
        </a>
      </section>

      {/* Footer */}
      <footer>
        <p>&copy; 2025 Pastelería 1000 Sabores</p>
      </footer>
    </>
  );
}

export default Home;
