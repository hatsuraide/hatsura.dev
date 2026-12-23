import '@fontsource/press-start-2p/index.css';
import './main.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App.tsx';

const root = document.getElementById('root') as HTMLElement;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Prerendered pages are hydrated. 404.html is served for any unknown URL, and the dev server sends
// an empty root, so those render from scratch.
if (root.dataset.path === (window.location.pathname.replace(/\/+$/, '') || '/')) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
