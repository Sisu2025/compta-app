// frontend/src/components/ClientDashboard.jsx
import { useState, useEffect } from 'react';
import './ClientDashboard.css';

export default function ClientDashboard({ user, onLogout }) {
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState(null);
  const [uploadMessage, setUploadMessage] = useState('');
  const [documents, setDocuments] = useState([]);

  // Chargement des documents (optionnel)
  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    const token = localStorage.getItem('access_token');
    try {
      const res = await fetch('http://localhost:8000/documents/', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setDocuments(data);
      }
    } catch (err) {
      console.error("Erreur chargement docs", err);
    }
  };

  // ✅ handleSubmit mis à jour avec JWT
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('access_token');
    if (!token) {
      alert("Veuillez vous reconnecter");
      return;
    }

    const formData = new FormData();
    let docType = '';

    if (text.trim()) {
      docType = 'text';
      formData.append('doc_type', 'text');
      formData.append('text_content', text);
    } else if (file) {
      docType = file.type.startsWith('image') ? 'image' : 'audio';
      formData.append('doc_type', docType);
      formData.append('file', file);
    } else if (audioBlob) {
      docType = 'audio';
      formData.append('doc_type', 'audio');
      formData.append('file', audioBlob, 'voice.webm');
    } else {
      alert('Veuillez entrer un texte, choisir un fichier ou enregistrer un audio.');
      return;
    }

    setUploadMessage('📨 Envoi en cours...');

    try {
      const res = await fetch('http://localhost:8000/upload/', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`  // ✅ JWT envoyé
        },
        body: formData,
      });

      if (res.ok) {
        setUploadMessage('✅ Envoyé !');
        setText('');
        setFile(null);
        setAudioBlob(null);
        setTimeout(fetchDocuments, 500);
      } else {
        const err = await res.json();
        setUploadMessage(`❌ ${err.detail || 'Échec'}`);
      }
    } catch (err) {
      setUploadMessage('⚠️ Erreur réseau');
      console.error(err);
    }

    setTimeout(() => setUploadMessage(''), 3000);
  };

  // Enregistrement audio (inchangé)
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const chunks = [];
      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = () => {
        setAudioBlob(new Blob(chunks, { type: 'audio/webm' }));
        stream.getTracks().forEach(t => t.stop());
      };
      mediaRecorder.start();
      setIsRecording(true);
      setTimeout(() => mediaRecorder.state !== 'inactive' && mediaRecorder.stop(), 10000);
    } catch (err) {
      alert("Microphone non autorisé.");
    }
  };

  // Stats
  const total = documents.length;
  const pending = documents.filter(d => d.status === "pending").length;
  const validated = documents.filter(d => d.status === "validated").length;

  return (
    <div className="client-dashboard">
      <header>
        <h1>Bonjour, {user.full_name || "Client"} 👋</h1>
        <button onClick={onLogout}>Déconnexion</button>
      </header>

      <div className="stats">
        <div className="stat-card blue">
          <span>Total</span>
          <strong>{total}</strong>
          <div className="icon">📊</div>
        </div>
        <div className="stat-card yellow">
          <span>En attente</span>
          <strong>{pending}</strong>
          <div className="icon">⏱️</div>
        </div>
        <div className="stat-card green">
          <span>Validés</span>
          <strong>{validated}</strong>
          <div className="icon">✅</div>
        </div>
      </div>

      {/* ✅ Formulaire d'upload avec JWT */}
      <section className="upload-section">
        <h2>Envoyer un document</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>📝 Message texte</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ex: Facture janvier 2025"
              rows="2"
            />
          </div>

          <div className="input-group">
            <label>📸 Photo de facture</label>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>

          <div className="input-group">
            <label>🎙️ Message vocal (10s max)</label>
            <div className="recording-control">
              {audioBlob ? (
                <span className="recorded">✅ Audio prêt</span>
              ) : (
                <button
                  type="button"
                  onClick={startRecording}
                  disabled={isRecording}
                  className="record-btn"
                >
                  {isRecording ? '🔴 Enregistrement...' : '🎤 Enregistrer'}
                </button>
              )}
            </div>
          </div>

          <button type="submit" className="submit-btn">
            Envoyer à mon comptable
          </button>

          {uploadMessage && (
            <p className={`upload-message ${uploadMessage.includes('✅') ? 'success' : uploadMessage.includes('❌') ? 'error' : ''}`}>
              {uploadMessage}
            </p>
          )}
        </form>
      </section>

      <section className="documents-list">
        <h2>Vos documents ({total})</h2>
        {documents.length === 0 ? (
          <p>Aucun document envoyé.</p>
        ) : (
          <div className="documents-grid">
            {documents.map(doc => (
              <div key={doc.id} className={`document-card ${doc.status}`}>
                <div className="doc-icon">
                  {doc.doc_type === "image" ? "🖼️" : doc.doc_type === "audio" ? "🔊" : "📝"}
                </div>
                <div className="doc-info">
                  <span className="type">{doc.doc_type}</span>
                  <span className={`status-badge ${doc.status}`}>
                    {doc.status === "pending" ? "En attente" : "Validé"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}