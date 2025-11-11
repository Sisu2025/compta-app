// frontend/src/App.jsx
import { useState, useEffect } from 'react';
import Signup from './components/Signup';
import ClientDashboard from './components/ClientDashboard';
import AccountantDashboard from './components/AccountantDashboard';
import './App.css';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  if (!user) return <Signup onLoginClick={handleLogin} />;
  if (user.role === 'merchant') return <ClientDashboard user={user} onLogout={handleLogout} />;
  if (user.role === 'accountant') return <AccountantDashboard user={user} onLogout={handleLogout} />;
  return <div>Chargement...</div>;
}