// frontend/src/main.jsx
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// 🔹 Méthode 100% compatible React 19
const root = document.getElementById('root');
if (root) {
  createRoot(root).render(<App />);
}