import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/ProtectedRoute.css';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Cargando...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="protected-container">
        <div className="protected-message">
          <h2>⚠️ Acceso restringido</h2>
          <p>Debes iniciar sesión para acceder a esta página</p>
          <div className="protected-buttons">
            <button onClick={() => navigate('/login')} className="btn btn-primary">
              Iniciar sesión
            </button>
            <button onClick={() => navigate('/register')} className="btn btn-secondary">
              Registrarse
            </button>
          </div>
        </div>
      </div>
    );
  }

  return children;
}
