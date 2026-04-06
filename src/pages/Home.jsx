import Hero from '../components/Hero';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import '../styles/Home.css';

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      
      <section className="home-benefits">
        <div className="benefits-container">
          <h2>¿Por qué elegirnos?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">⚡</div>
              <h3>Envío Rápido</h3>
              <p>Delivery en 30 minutos o menos, directamente a tu puerta</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🍽️</div>
              <h3>Ingredientes Premium</h3>
              <p>Seleccionamos los mejores ingredientes locales y frescos</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">👨‍🍳</div>
              <h3>Chefs Profesionales</h3>
              <p>Preparadas por nuestro equipo de chefs especializados</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🌟</div>
              <h3>Calidad Garantizada</h3>
              <p>Satisfacción 100% garantizada en cada orden</p>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <FAQ />

      <section className="home-cta">
        <div className="cta-content">
          <h2>¿Listo para la mejor hamburguesa?</h2>
          <p>Ordena ahora y disfruta de un 20% de descuento en tu primer pedido</p>
        </div>
      </section>
    </div>
  );
}
