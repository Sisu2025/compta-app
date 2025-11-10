// frontend/src/components/ClientDashboard.jsx
export default function ClientDashboard({ user, onLogout }) {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>👋 Bonjour, {user.full_name}</h1>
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
        <div style={{ background: '#e3f2fd', padding: '20px', borderRadius: '8px' }}>
          <h3>📊 Total</h3>
          <p style={{ fontSize: '24px', margin: '10px 0' }}>5</p>
        </div>
        <div style={{ background: '#fff3e0', padding: '20px', borderRadius: '8px' }}>
          <h3>⏱️ En attente</h3>
          <p style={{ fontSize: '24px', margin: '10px 0', color: '#e65100' }}>2</p>
        </div>
        <div style={{ background: '#e8f5e8', padding: '20px', borderRadius: '8px' }}>
          <h3>✅ Validés</h3>
          <p style={{ fontSize: '24px', margin: '10px 0', color: '#2e7d32' }}>3</p>
        </div>
      </div>

      <section style={{ background: 'white', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
        <h2>📤 Envoyer une pièce comptable</h2>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button style={{
            flex: 1,
            minWidth: '150px',
            padding: '15px',
            background: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            cursor: 'pointer'
          }}>
            📸 Prendre une photo
          </button>
          <button style={{
            flex: 1,
            minWidth: '150px',
            padding: '15px',
            background: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            cursor: 'pointer'
          }}>
            🎙️ Message vocal
          </button>
        </div>
      </section>

      <section>
        <h2>📁 Vos documents récents</h2>
        <div style={{ background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
          <div style={{ padding: '16px', borderBottom: '1px solid #eee' }}>
            <strong>Facture EDF</strong> • 📸 • <span style={{ color: '#e65100' }}>En attente</span>
            <div style={{ fontSize: '0.85em', color: '#777' }}>12 avr. 2025</div>
          </div>
          <div style={{ padding: '16px' }}>
            <strong>Reçu téléphonie</strong> • 🎙️ • <span style={{ color: '#2e7d32' }}>Validé</span>
            <div style={{ fontSize: '0.85em', color: '#777' }}>10 avr. 2025</div>
          </div>
        </div>
      </section>
    </div>
  );
}