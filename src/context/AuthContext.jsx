import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cargar usuario del localStorage si existe
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Simular validación básica
    if (email && password) {
      const userData = {
        id: Math.random(),
        email,
        name: email.split('@')[0],
        loginTime: new Date().toLocaleString()
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const register = (name, email, password, confirmPassword) => {
    // Validaciones
    if (!name || !email || !password || !confirmPassword) {
      return { success: false, error: 'Todos los campos son requeridos' };
    }
    if (password !== confirmPassword) {
      return { success: false, error: 'Las contraseñas no coinciden' };
    }
    if (password.length < 6) {
      return { success: false, error: 'La contraseña debe tener al menos 6 caracteres' };
    }
    if (!email.includes('@')) {
      return { success: false, error: 'Email inválido' };
    }

    const userData = {
      id: Math.random(),
      name,
      email,
      registerDate: new Date().toLocaleDateString()
    };
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de AuthProvider');
  }
  return context;
};
