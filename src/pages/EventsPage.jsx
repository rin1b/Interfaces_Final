import Events from '../components/Events';
import '../styles/Pages.css';

export default function EventsPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Servicios para Eventos</h1>
        <p>Catering premium para tus momentos especiales</p>
      </div>
      <Events />
    </div>
  );
}
