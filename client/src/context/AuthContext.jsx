import { createContext, useContext, useState } from 'react';
import { authService } from '../api/services';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('clf_user');
    return saved ? JSON.parse(saved) : null;
  });

  const persistSession = ({ user: u, token }) => {
    setUser(u);
    localStorage.setItem('clf_user', JSON.stringify(u));
    localStorage.setItem('clf_token', token);
    return u;
  };

  const registerStudent = async (payload) => {
    const data = await authService.register(payload);
    return persistSession(data);
  };

  const loginStudent = async ({ identifier, password }) => {
    const data = await authService.loginStudent(identifier, password);
    return persistSession(data);
  };

  const loginAdmin = async ({ identifier, password }) => {
    const data = await authService.loginAdmin(identifier, password);
    return persistSession(data);
  };

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('clf_user', JSON.stringify(updated));
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    localStorage.removeItem('clf_user');
    localStorage.removeItem('clf_token');
  };

  return (
    <AuthContext.Provider value={{ user, registerStudent, loginStudent, loginAdmin, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
