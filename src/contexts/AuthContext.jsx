import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ams_auth')) || null; } catch { return null; }
  });
  const [splashDone, setSplashDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setSplashDone(true), 1400);
    return () => clearTimeout(t);
  }, []);

  // login checks stored users
  const login = (email, password) => {
    try {
      const users = JSON.parse(localStorage.getItem('ams_users') || '[]');
      const found = users.find(u => u.email === email && u.password === password);
      if (found) {
        setUser(found);
        localStorage.setItem('ams_auth', JSON.stringify(found));
        return true;
      }
    } catch {}
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ams_auth');
  };

  const register = (payload) => {
    try {
      const users = JSON.parse(localStorage.getItem('ams_users') || '[]');
      users.push(payload);
      localStorage.setItem('ams_users', JSON.stringify(users));
      setUser(payload);
      localStorage.setItem('ams_auth', JSON.stringify(payload));
    } catch {}
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, splashDone }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
