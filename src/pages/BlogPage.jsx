import Blog from '../components/Blog';
import '../styles/Pages.css';

export default function BlogPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Blog & Artículos</h1>
        <p>Historias, recetas y tendencias culinarias</p>
      </div>
      <Blog />
    </div>
  );
}
