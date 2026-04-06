import '../styles/FAQ.css';
import { useState } from 'react';

export default function FAQ() {
  const [activeId, setActiveId] = useState(1);

  const faqs = [
    {
      id: 1,
      question: '¿Cuál es el tiempo de entrega?',
      answer: 'Realizamos entregas en 30 minutos o menos. El tiempo exacto depende de tu ubicación y el volumen de pedidos.'
    },
    {
      id: 2,
      question: '¿Aceptan pedidos personalizados?',
      answer: 'Sí, puedes personalizar cualquier hamburguesa. Contáctanos con tus preferencias y crearemos tu burger ideal.'
    },
    {
      id: 3,
      question: '¿Tienen opciones vegetarianas?',
      answer: 'Por supuesto. Contamos con hamburguesas veganas, vegetarianas y opciones sin gluten. ¡Todos cabemos aquí!'
    },
    {
      id: 4,
      question: '¿Cuáles son los métodos de pago?',
      answer: 'Aceptamos tarjetas de crédito/débito, billeteras digitales, efectivo contra entrega y transferencias bancarias.'
    },
    {
      id: 5,
      question: '¿Hacen catering para eventos?',
      answer: 'Sí, tenemos paquetes especiales para cumpleaños, bodas, eventos corporativos. Contacta nuestro equipo.'
    },
    {
      id: 6,
      question: '¿Hay descuentos o promociones?',
      answer: 'Sí, ofrecemos 20% en primer pedido, descuentos por cantidad y promociones semanales. ¡Suscríbete al newsletter!'
    }
  ];

  return (
    <section className="faq">
      <div className="faq-container">
        <div className="section-header">
          <span className="badge-section">❓ PREGUNTAS FRECUENTES</span>
          <h2>¿Tienes dudas?</h2>
          <p>Encuentra respuestas a las preguntas más comunes</p>
        </div>

        <div className="faq-grid">
          <div className="faq-list">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className={`faq-item ${activeId === faq.id ? 'active' : ''}`}
                onClick={() => setActiveId(activeId === faq.id ? null : faq.id)}
              >
                <div className="faq-question">
                  <span className="faq-icon">
                    {activeId === faq.id ? '−' : '+'}
                  </span>
                  <h3>{faq.question}</h3>
                </div>
                {activeId === faq.id && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="faq-contact">
            <div className="contact-box">
              <div className="contact-icon">💬</div>
              <h3>¿No encuentras tu respuesta?</h3>
              <p>Nuestro equipo está disponible 24/7 para ayudarte</p>
              <a href="/contacto" className="btn btn-primary">
                Enviar mensaje
              </a>
              <div className="contact-methods">
                <p>O contáctanos por:</p>
                <a href="tel:+34666888999">📞 +34 (666) 888-999</a>
                <a href="mailto:hola@juicylucy.com">✉️ hola@juicylucy.com</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
