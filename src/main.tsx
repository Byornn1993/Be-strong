import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import './index.css';
import './lib/installPrompt';
import './lib/closeKeyboard'; // iPhone: toetsenbord sluit na elke actie (zoals Ordo)
import App from './App';

// Vraag persistente opslag aan, zodat de browser de lokale data (en een lopende workout) niet zomaar opruimt.
if (navigator.storage?.persist) void navigator.storage.persist().catch(() => {});

// Opstartbeelden staan sinds 3/12 in de bewaarplek "splash-seizoen-3" (herfst terug naar het origineel); oude bewaarplekken opruimen.
if (typeof caches !== 'undefined') for (const c of ['splash-seizoen', 'splash-seizoen-2']) void caches.delete(c).catch(() => {});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
