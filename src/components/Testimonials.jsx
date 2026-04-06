import '../styles/Testimonials.css';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'María González',
      role: 'Cliente VIP',
      image: 'https://avatars.dicebear.com/api/avataaars/Maria.svg?scale=80',
      text: 'Las mejores hamburguesas que he probado. El servicio es impecable y la calidad es excepcional.',
      rating: 5
    },
    {
      id: 2,
      name: 'Carlos Ruiz',
      role: 'Empresario',
      image: 'https://avatars.dicebear.com/api/avataaars/Carlos.svg?scale=80',
      text: 'Usamos Juicy Lucy para todos nuestros eventos corporativos. Profesionales y deliciosos.',
      rating: 5
    },
    {
      id: 3,
      name: 'Sofia Martínez',
      role: 'Foodie',
      image: 'https://avatars.dicebear.com/api/avataaars/Sofia.svg?scale=80',
      text: 'Ingredientes frescos, sabores únicos, delivery puntual. Una experiencia gastronómica completa.',
      rating: 5
    }
  ];

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <div className="section-header">
          <span className="badge-section">⭐ TESTIMONIOS</span>
          <h2>Lo que nuestros clientes dicen</h2>
          <p>Miles de clientes satisfechos en toda la ciudad</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-rating">
                {'⭐'.repeat(testimonial.rating)}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="author-image"
                />
                <div>
                  <p className="author-name">{testimonial.name}</p>
                  <p className="author-role">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
