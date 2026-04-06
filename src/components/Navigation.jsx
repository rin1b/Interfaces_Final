import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import UserProfile from './UserProfile';
import '../styles/Navigation.css';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsProfileOpen(false);
  };

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-brand" onClick={() => setIsMenuOpen(false)}>
          <span className="brand-icon">🍔</span>
          Juicy Lucy
        </Link>
        
        <button 
          className="hamburger" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Inicio</Link>
          <Link to="/productos" onClick={() => setIsMenuOpen(false)}>Productos</Link>
          <Link to="/eventos" onClick={() => setIsMenuOpen(false)}>Eventos</Link>
          <Link to="/blog" onClick={() => setIsMenuOpen(false)}>Blog</Link>
          <Link to="/contacto" onClick={() => setIsMenuOpen(false)}>Contacto</Link>
          
          {user ? (
            <div className="nav-user">
              <div 
                className="user-avatar"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
              >
                {user.name?.charAt(0).toUpperCase()}
              </div>
              {isProfileOpen && (
                <div className="profile-dropdown">
                  <UserProfile />
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-login" onClick={() => setIsMenuOpen(false)}>
                Iniciar sesión
              </Link>
              <Link to="/register" className="btn-order" onClick={() => setIsMenuOpen(false)}>
                Registrate
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
