import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('applywise_user') || 'null');
    } catch {
      return null;
    }
  });
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('applywise_token');
    if (!token) {
      setChecking(false);
      return;
    }
    api.get('/auth/me')
      .then(({ data }) => {
        setUser(data.user);
        localStorage.setItem('applywise_user', JSON.stringify(data.user));
      })
      .catch(() => {
        localStorage.removeItem('applywise_token');
        localStorage.removeItem('applywise_user');
        setUser(null);
      })
      .finally(() => setChecking(false));
  }, []);

  const saveLogin = (data) => {
    localStorage.setItem('applywise_token', data.token);
    localStorage.setItem('applywise_user', JSON.stringify(data.user));
    setUser(data.user);
  };

  const register = async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    saveLogin(data);
    return data;
  };

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    saveLogin(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('applywise_token');
    localStorage.removeItem('applywise_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, checking, isAuthenticated: Boolean(user), register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
