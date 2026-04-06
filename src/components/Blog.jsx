import '../styles/Blog.css';

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: 'Los Secretos de la Hamburguesa Perfecta',
      date: '15 Mar, 2024',
      category: 'Recetas',
      image: 'https://loremflickr.com/500/350/burger,cook?lock=20',
      excerpt: 'Descubre los secretos detrás de la hamburguesa perfecta: desde la elección de la carne hasta el tostado del pan.'
    },
    {
      id: 2,
      title: 'Tendencias Culinarias 2024',
      date: '10 Mar, 2024',
      category: 'Tendencias',
      image: 'https://loremflickr.com/500/350/food,kitchen?lock=21',
      excerpt: 'Conoce las tendencias gastronómicas más calientes del año en la cocina de comida rápida gourmet.'
    },
    {
      id: 3,
      title: 'Ingredientes Locales: Calidad Garantizada',
      date: '05 Mar, 2024',
      category: 'Sostenibilidad',
      image: 'https://loremflickr.com/500/350/vegetables,fresh?lock=22',
      excerpt: 'Nuestro compromiso con ingredientes locales y sostenibles que garantizan la máxima calidad en cada mordida.'
    }
  ];

  return (
    <section className="blog" id="blog">
      <div className="blog-container">
        <div className="section-header">
          <span className="badge-section">📰 BLOG</span>
          <h2>Últimas Noticias & Artículos</h2>
          <p>Historias, recetas y tendencias culinarias de nuestro mundo gourmet</p>
        </div>

        <div className="blog-grid">
          {posts.map((post) => (
            <article key={post.id} className="blog-card">
              <div className="blog-image">
                <img 
                  src={post.image} 
                  alt={post.title}
                  loading="lazy"
                  className="blog-img"
                />
                <span className="blog-category">{post.category}</span>
              </div>
              <div className="blog-content">
                <p className="blog-date">{post.date}</p>
                <h3>{post.title}</h3>
                <p className="blog-excerpt">{post.excerpt}</p>
                <a href="#" className="blog-link">Leer más →</a>
              </div>
            </article>
          ))}
        </div>

        <div className="blog-newsletter">
          <h3>Suscríbete a nuestro Newsletter</h3>
          <p>Recibe recetas, tips y promociones exclusivas cada semana</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Tu correo electrónico" />
            <button className="btn btn-primary">Suscribirse</button>
          </div>
        </div>
      </div>
    </section>
  );
}
