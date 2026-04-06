import Contact from '../components/Contact';
import '../styles/Pages.css';

export default function ContactPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Ponte en Contacto</h1>
        <p>¿Preguntas o sugerencias? Estamos aquí para ayudarte</p>
      </div>
      <Contact />
    </div>
  );
}
