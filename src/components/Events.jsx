import '../styles/Events.css';

export default function Events() {
  const events = [
    {
      id: 1,
      title: 'Cumpleaños',
      description: 'Catering completo para fiestas. Menús personalizados y decoración temática.',
      icon: '🎉',
      color: '#ff6b35'
    },
    {
      id: 2,
      title: 'Eventos Corporativos',
      description: 'Reuniones de trabajo con servicio de comidas. Opciones gourmet y buffet.',
      icon: '💼',
      color: '#48dbfb'
    },
    {
      id: 3,
      title: 'Bodas & Compromisos',
      description: 'Servicio premium para tu evento especial. Menús exclusivos y atención VIP.',
      icon: '💍',
      color: '#ff6b9d'
    },
    {
      id: 4,
      title: 'Reuniones Deportivas',
      description: 'Comida para equipos y grupos. Paquetes económicos y nutritivos.',
      icon: '⚽',
      color: '#36a3ff'
    }
  ];

  return (
    <section className="events" id="eventos">
      <div className="events-container">
        <div className="section-header">
          <span className="badge-section">🎊 EVENTOS</span>
          <h2>Servicios para tu Evento Especial</h2>
          <p>Hacemos que cada momento sea memorable con nuestras hamburguesas premium</p>
        </div>

        <div className="events-grid">
          {events.map((event) => (
            <div 
              key={event.id} 
              className="event-card"
              style={{ '--event-color': event.color }}
            >
              <div className="event-icon">{event.icon}</div>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
              <button className="event-btn">Solicitar presupuesto</button>
            </div>
          ))}
        </div>

        <div className="contact-event">
          <h3>¿Necesitas un servicio personalizado?</h3>
          <p>Contáctanos y crearemos el menú perfecto para tu evento</p>
          <button className="btn btn-primary">Ponte en contacto</button>
        </div>
      </div>
    </section>
  );
}
