// frontend/src/components/AccountantDashboard.jsx
import { useState, useEffect } from 'react';
import './AccountantDashboard.css';

export default function AccountantDashboard({ user, onLogout }) {
  const [clients, setClients] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  // 🔹 Chargement simulé (à remplacer par fetch API en production)
  useEffect(() => {
    const mockClients = [
      { id: 3, full_name: "Ballo Landry", phone: "+243123456789", role: "merchant" },
      { id: 1, full_name: "Dubois Marie", phone: "+243987654321", role: "merchant" },
      { id: 2, full_name: "Lemoine Jean", phone: "+243555555555", role: "merchant" },
      { id: 4, full_name: "Tshibangu Sarah", phone: "+243111222333", role: "merchant" },
    ];

    const mockDocuments = [
      { id: 1, user_id: 3, doc_type: "image", status: "pending", created_at: "2025-04-10T14:22:00" },
      { id: 2, user_id: 1, doc_type: "audio", status: "validated", created_at: "2025-04-09T10:15:00" },
      { id: 3, user_id: 2, doc_type: "text", status: "pending", created_at: "2025-04-08T16:40:00" },
      { id: 4, user_id: 4, doc_type: "image", status: "validated", created_at: "2025-04-07T09:30:00" },
    ];

    // 🔹 Tri alphabétique des clients par NOM
    const sortedClients = [...mockClients].sort((a, b) =>
      a.full_name.localeCompare(b.full_name, 'fr', { sensitivity: 'base' })
    );

    setClients(sortedClients);
    setDocuments(mockDocuments);
    setLoading(false);
  }, []);

  // 🔹 Filtrage des documents
  const filteredDocs = filter === 'all' 
    ? documents 
    : documents.filter(doc => doc.status === filter);

  // 🔹 Stats
  const totalClients = clients.length;
  const totalDocs = documents.length;
  const pendingDocs = documents.filter(d => d.status === "pending").length;
  const validatedDocs = documents.filter(d => d.status === "validated").length;

  return (
    <div className="accountant-dashboard">
      <header>
        <h1>📊 Tableau de bord — {user.full_name}</h1>
        <button onClick={onLogout} className="logout-btn">
          🔒 Déconnexion
        </button>
      </header>

      <div className="stats-grid">
        <StatCard title="Clients" value={totalClients} icon="👥" color="#6c63ff" />
        <StatCard title="Documents" value={totalDocs} icon="📄" color="#00bfa5" />
        <StatCard title="En attente" value={pendingDocs} icon="⏳" color="#ffb300" />
        <StatCard title="Validés" value={validatedDocs} icon="✅" color="#4caf50" />
      </div>

      <div className="filters">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          Tous ({totalDocs})
        </button>
        <button
          className={filter === 'pending' ? 'active' : ''}
          onClick={() => setFilter('pending')}
        >
          En attente ({pendingDocs})
        </button>
        <button
          className={filter === 'validated' ? 'active' : ''}
          onClick={() => setFilter('validated')}
        >
          Validés ({validatedDocs})
        </button>
      </div>

      <section className="clients-section">
        <div className="section-header">
          <h2>👥 Clients ({totalClients}) — Triés A → Z</h2>
        </div>

        {loading ? (
          <div className="loading">Chargement...</div>
        ) : (
          <div className="clients-list">
            {clients.map(client => (
              <div key={client.id} className="client-card">
                <div className="client-info">
                  <strong>{client.full_name}</strong>
                  <span className="phone">{client.phone}</span>
                </div>
                <div className="client-stats">
                  <span className="doc-count">
                    {documents.filter(d => d.user_id === client.id).length} docs
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="documents-section">
        <div className="section-header">
          <h2>📋 Documents ({filteredDocs.length})</h2>
        </div>

        {filteredDocs.length === 0 ? (
          <p className="no-data">Aucun document à afficher.</p>
        ) : (
          <div className="documents-grid">
            {filteredDocs.map(doc => {
              const client = clients.find(c => c.id === doc.user_id);
              return (
                <div key={doc.id} className={`document-card status-${doc.status}`}>
                  <div className="doc-icon">
                    {doc.doc_type === "image" ? "🖼️" : 
                     doc.doc_type === "audio" ? "🔊" : "📝"}
                  </div>
                  <div className="doc-content">
                    <div className="client-name">
                      {client ? client.full_name : "Inconnu"}
                    </div>
                    <div className="doc-type">{doc.doc_type}</div>
                    <div className="doc-date">
                      {new Date(doc.created_at).toLocaleDateString('fr-FR')}
                    </div>
                  </div>
                  <div className={`status-badge ${doc.status}`}>
                    {doc.status === "pending" ? "En attente" : "Validé"}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

// 🔹 Composant réutilisable : Carte de statistiques
function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat-card" style={{ borderLeftColor: color }}>
      <div className="stat-icon" style={{ background: `${color}20`, color }}>
        {icon}
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-title">{title}</div>
    </div>
  );
}