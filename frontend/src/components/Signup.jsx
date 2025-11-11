// frontend/src/components/Signup.jsx
import { useState } from 'react';
import './Signup.css';

export default function Signup({ onLoginClick }) {
  const [tab, setTab] = useState('client');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  // ✅ Fonction mise à jour : stocke le token JWT
  const handleComptableLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:8000/login-comptable/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ code, password })
      });
      const data = await res.json();
      if (res.ok) {
        // ✅ Stocke le token + user
        localStorage.setItem('access_token', data.access_token);
        localStorage.setItem('user', JSON.stringify(data.user));
        onLoginClick(data.user);
      } else {
        setMsg(`❌ ${data.detail || 'Erreur'}`);
      }
    } catch (err) {
      setMsg('⚠️ Serveur injoignable');
    }
  };

  const handleClientSignup = () => {
    const mockUser = {
      id: 1,
      full_name: "Client Test",
      phone: "+243123456789",
      role: "merchant"
    };
    localStorage.setItem('user', JSON.stringify(mockUser));
    onLoginClick(mockUser);
  };

  return (
    <div className="signup-container">
      <div className="tabs">
        <button className={tab === 'client' ? 'active' : ''} onClick={() => setTab('client')}>🧑‍💼 Client</button>
        <button className={tab === 'comptable' ? 'active' : ''} onClick={() => setTab('comptable')}>🔐 Accès Comptable</button>
      </div>

      {tab === 'client' && (
        <div className="form-card">
          <h2>S'inscrire comme Commerçant</h2>
          <button className="btn-primary" onClick={handleClientSignup}>
            ✅ S'inscrire
          </button>
        </div>
      )}

      {tab === 'comptable' && (
        <div className="form-card">
          <h2>Accès Comptable</h2>
          <form onSubmit={handleComptableLogin}>
            <input
              type="text"
              placeholder="Code Comptable"
              value={code}
              onChange={e => setCode(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary">
              🔓 Accéder
            </button>
            {msg && <p className="message">{msg}</p>}
          </form>
        </div>
      )}
    </div>
  );
}