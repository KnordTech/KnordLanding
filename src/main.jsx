import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import PrivacyPage from './pages/PrivacyPage.jsx';
import MedOrbitPage from './pages/MedOrbitPage.jsx';
import MedOrbitPrivacyPage from './pages/MedOrbitPrivacyPage.jsx';
import { initUtms } from './lib/utm.js';

initUtms();

// Minimal pathname routing — the site is otherwise a single page, so a full router would
// be overkill. `/nityavali` (old links and ads) now shows the same Nityavali-led home.
const path = window.location.pathname.replace(/\/+$/, '');
const ROUTES = { '/privacy': PrivacyPage, '/privacy/medorbit': MedOrbitPrivacyPage, '/medorbit': MedOrbitPage };
const Root = ROUTES[path.toLowerCase()] ?? App;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
