import '../styles/Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-background"></div>
      <div className="hero-content">
        <div className="hero-text">
          <span className="hero-badge">🎯 Hamburguesas Premium</span>
          <h1 className="hero-title">La experiencia culinaria que tu ciudad merece</h1>
          <p className="hero-subtitle">
            Ingredientes frescos, sabores audaces y delivery en 30 minutos. 
            Disfruta de las mejores hamburguesas gourmet.
          </p>
          <div className="hero-buttons">
            <a href="/productos" className="btn btn-primary">
              Explora nuestro menú
            </a>
            <a href="/contacto" className="btn btn-secondary">
              Contáctanos
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">+10k</span>
              <span className="stat-label">Clientes felices</span>
            </div>
            <div className="stat">
              <span className="stat-number">4.9★</span>
              <span className="stat-label">Valoración</span>
            </div>
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Delivery</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src="https://loremflickr.com/600/600/burger?lock=1" 
            alt="Hamburguesa Premium Artesanal - Juicy Lucy"
            className="hero-img"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
