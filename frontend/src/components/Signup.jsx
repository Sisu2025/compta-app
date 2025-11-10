// frontend/src/components/Signup.jsx
export default function Signup({ onLoginClick }) {
  return (
    <div style={{
      maxWidth: '400px',
      margin: '50px auto',
      padding: '30px',
      border: '1px solid #ddd',
      borderRadius: '10px',
      textAlign: 'center',
      background: 'white',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <h2>👋 Bienvenue</h2>
      <p>Inscrivez-vous pour commencer</p>
      
      <div style={{ marginTop: '20px' }}>
        <button
          onClick={() => onLoginClick({
            id: 1,
            full_name: "Landry Ballo",
            phone: "+243123456789",
            role: "merchant"
          })}
          style={{
            display: 'block',
            width: '100%',
            padding: '12px',
            background: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px',
            marginBottom: '10px'
          }}
        >
          🧑‍💼 S’inscrire comme Commerçant
        </button>

        <button
          onClick={() => onLoginClick({
            id: 2,
            full_name: "Comptable Pro",
            phone: "+243987654321",
            role: "accountant"
          })}
          style={{
            display: 'block',
            width: '100%',
            padding: '12px',
            background: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          👔 S’inscrire comme Comptable
        </button>
      </div>

      <p style={{ marginTop: '20px', color: '#666' }}>
        Déjà inscrit ? <button
          onClick={() => alert("Fonctionnalité de connexion à venir")}
          style={{
            background: 'none',
            border: 'none',
            color: '#007bff',
            cursor: 'pointer',
            textDecoration: 'underline'
          }}
        >Se connecter</button>
      </p>
    </div>
  );
}