// frontend/src/App.jsx
import { useState, useEffect } from 'react';
import Signup from './components/Signup';
import ClientDashboard from './components/ClientDashboard';
import AccountantDashboard from './components/AccountantDashboard';
import './App.css';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState('');

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
        setRole(parsed.role);
        setIsLoggedIn(true);
      } catch (e) {
        console.warn("Données utilisateur corrompues dans localStorage");
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setRole(userData.role);
    setIsLoggedIn(true);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setRole('');
    localStorage.removeItem('user');
  };

  if (!isLoggedIn) {
    return <Signup onLoginClick={handleLogin} />;
  }

  if (role === 'merchant') {
    return <ClientDashboard user={user} onLogout={handleLogout} />;
  }

  if (role === 'accountant') {
    return <AccountantDashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      fontSize: '1.2rem',
      color: '#555'
    }}>
      Chargement...
    </div>
  );
}