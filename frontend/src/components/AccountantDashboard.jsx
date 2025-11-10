// frontend/src/components/AccountantDashboard.jsx
export default function AccountantDashboard({ user, onLogout }) {
  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>📊 Tableau de bord — {user.full_name}</h1>
        <button
          onClick={onLogout}
          style={{
            background: '#dc3545',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Déconnexion
        </button>
      </header>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '30px'
      }}>
        <div style={{ background: '#f3e5f5', padding: '20px', borderRadius: '8px' }}>
          <h3>👥 Clients</h3>
          <p style={{ fontSize: '24px', margin: '10px 0', color: '#7b1fa2' }}>12</p>
        </div>
        <div style={{ background: '#e3f2fd', padding: '20px', borderRadius: '8px' }}>
          <h3>📄 Documents</h3>
          <p style={{ fontSize: '24px', margin: '10px 0', color: '#1976d2' }}>47</p>
        </div>
        <div style={{ background: '#fff3e0', padding: '20px', borderRadius: '8px' }}>
          <h3>⏱️ En attente</h3>
          <p style={{ fontSize: '24px', margin: '10px 0', color: '#e65100' }}>8</p>
        </div>
        <div style={{ background: '#e8f5e8', padding: '20px', borderRadius: '8px' }}>
          <h3>✅ Validés</h3>
          <p style={{ fontSize: '24px', margin: '10px 0', color: '#2e7d32' }}>39</p>
        </div>
      </div>

      <section>
        <h2>📋 Derniers documents à valider</h2>
        <div style={{ background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
          <div style={{ padding: '16px', borderBottom: '1px solid #eee' }}>
            <strong>Landry Ballo</strong> • 📸 Facture EDF • <span style={{ color: '#e65100' }}>En attente</span>
            <div style={{ fontSize: '0.85em', color: '#777' }}>12 avr. 2025</div>
          </div>
          <div style={{ padding: '16px', borderBottom: '1px solid #eee' }}>
            <strong>Marie Dubois</strong> • 📝 Note de frais • <span style={{ color: '#e65100' }}>En attente</span>
            <div style={{ fontSize: '0.85em', color: '#777' }}>11 avr. 2025</div>
          </div>
          <div style={{ padding: '16px' }}>
            <strong>Jean Lemoine</strong> • 🎙️ Rappel client • <span style={{ color: '#2e7d32' }}>Validé</span>
            <div style={{ fontSize: '0.85em', color: '#777' }}>10 avr. 2025</div>
          </div>
        </div>
      </section>
    </div>
  );
}