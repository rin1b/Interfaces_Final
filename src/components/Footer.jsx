import '../styles/Footer.css';
import { useNavigate } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>🍔 Juicy Lucy</h4>
          <p>Las mejores hamburguesas gourmet de la ciudad. Ingredientes frescos, sabores audaces y delivery rápido.</p>
          <div className="payment-methods">
            <span title="Tarjetas">💳</span>
            <span title="Transferencia">🏦</span>
            <span title="Billetera Digital">📱</span>
            <span title="Efectivo">💵</span>
          </div>
        </div>

        <div className="footer-section">
          <h4>Navegación</h4>
          <ul>
            <li><a href="/">Inicio</a></li>
            <li><a href="/productos">Productos</a></li>
            <li><a href="/eventos">Eventos</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/contacto">Contacto</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Servicios</h4>
          <ul>
            <li><a href="#delivery">Delivery a domicilio</a></li>
            <li><a href="#pickup">Retiro en tienda</a></li>
            <li><a href="#catering">Catering y eventos</a></li>
            <li><a href="#group-orders">Pedidos en grupo</a></li>
            <li><a href="#loyalty">Programa de lealtad</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contacto</h4>
          <p className="contact-item">
            <span>📞</span>
            <a href="tel:+34666888999">+34 (666) 888-999</a>
          </p>
          <p className="contact-item">
            <span>✉️</span>
            <a href="mailto:hola@juicylucy.com">hola@juicylucy.com</a>
          </p>
          <p className="contact-item">
            <span>📍</span>
            Calle Principal 123
          </p>
          <p className="contact-item">
            <span>⏰</span>
            Lun-Vie: 11:00 - 23:00
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-legal">
          <p>&copy; {currentYear} Juicy Lucy. Todos los derechos reservados.</p>
          <div className="footer-links">
            <a href="#privacy">Privacidad</a>
            <span className="separator">•</span>
            <a href="#terms">Términos</a>
            <span className="separator">•</span>
            <a href="#cookies">Cookies</a>
          </div>
        </div>
        <div className="social-media">
          <p>Síguenos:</p>
          <div className="social-links">
            <a href="#facebook" title="Facebook">f</a>
            <a href="#instagram" title="Instagram">📷</a>
            <a href="#twitter" title="Twitter">𝕏</a>
            <a href="#tiktok" title="TikTok">🎵</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
