import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/UserProfile.css';

export default function UserProfile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="user-profile-modal">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3>{user?.name}</h3>
            <p>{user?.email}</p>
          </div>
        </div>

        <div className="profile-sections">
          <div className="profile-section">
            <h4>Información</h4>
            <p className="profile-info">
              <span>📧 Email:</span> {user?.email}
            </p>
            {user?.registerDate && (
              <p className="profile-info">
                <span>📅 Registrado:</span> {user?.registerDate}
              </p>
            )}
          </div>

          <div className="profile-section">
            <h4>Opciones</h4>
            <button className="profile-btn">Mis Pedidos</button>
            <button className="profile-btn">Direcciones</button>
            <button className="profile-btn">Método de Pago</button>
            <button className="profile-btn">Preferencias</button>
          </div>
        </div>

        <button onClick={handleLogout} className="btn-logout-modal">
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
