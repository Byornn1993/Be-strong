import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import './index.css';
import './lib/installPrompt';
import './lib/closeKeyboard'; // iPhone: toetsenbord sluit na elke actie (zoals Ordo)
import App from './App';

// Vraag persistente opslag aan, zodat de browser de lokale data (en een lopende workout) niet zomaar opruimt.
if (navigator.storage?.persist) void navigator.storage.persist().catch(() => {});

// Opstartbeelden staan sinds 3/12 in de bewaarplek "splash-seizoen-2" (nieuwe beelden); de oude bewaarplek opruimen.
if (typeof caches !== 'undefined') void caches.delete('splash-seizoen').catch(() => {});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
