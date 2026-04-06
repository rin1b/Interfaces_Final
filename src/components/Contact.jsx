import '../styles/Contact.css';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulario enviado:', formData);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section className="contact" id="contacto">
      <div className="contact-container">
        <div className="contact-header">
          <span className="badge-section">✉️ CONTACTO</span>
          <h2>¿Preguntas o Sugerencias?</h2>
          <p>Nos encantaría escucharte. Ponte en contacto con nosotros hoy</p>
        </div>

        <div className="contact-content">
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nombre completo</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Teléfono</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+34 666 888 999"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Mensaje</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Cuéntanos lo que piensas..."
                  rows="5"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">Enviar Mensaje</button>
            </form>
          </div>

          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <div>
                <h4>Ubicación</h4>
                <p>Calle Principal 123<br/>Ciudad, País 12345</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">📞</div>
              <div>
                <h4>Teléfono</h4>
                <p><a href="tel:+34666888999">+34 (666) 888-999</a></p>
                <p><a href="tel:+34123456789">+34 (123) 456-789</a></p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">✉️</div>
              <div>
                <h4>Email</h4>
                <p><a href="mailto:hola@juicylucy.com">hola@juicylucy.com</a></p>
                <p><a href="mailto:eventos@juicylucy.com">eventos@juicylucy.com</a></p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">⏰</div>
              <div>
                <h4>Horario</h4>
                <p>Lunes - Viernes: 11:00 - 23:00<br/>Sábado - Domingo: 12:00 - 00:00</p>
              </div>
            </div>

            <div className="social-links">
              <h4>Síguenos</h4>
              <div className="social-icons">
                <a href="#" aria-label="Facebook">f</a>
                <a href="#" aria-label="Instagram">📷</a>
                <a href="#" aria-label="Twitter">𝕏</a>
                <a href="#" aria-label="WhatsApp">💬</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
