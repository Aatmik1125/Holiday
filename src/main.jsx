// ============================================
//  HOLIDAY TRIP — REACT ENTRY POINT
//  File: src/main.jsx
//  This is the first JS file that runs.
//  It mounts the entire React app into
//  the <div id="root"> in index.html
// ============================================

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App.jsx';

// Global styles — loaded once here, applies everywhere
import './index.css';

// Mount React app inside <div id="root"> in index.html
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter enables React Router navigation across the whole app */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
