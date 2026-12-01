import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './global.css';
import './lib/externalLinkLoader';

// Restore the visual world before React mounts to avoid a theme flash.
try {
  const savedTheme = window.localStorage.getItem('ar-theme');
  const savedLang = window.localStorage.getItem('ar-lang');
  if (savedTheme && ['light', 'github', 'mario'].includes(savedTheme)) document.documentElement.dataset.theme = savedTheme;
  if (savedLang === 'fa' || savedLang === 'en') {
    document.documentElement.lang = savedLang;
    document.documentElement.dir = savedLang === 'fa' ? 'rtl' : 'ltr';
  }
} catch { /* Storage is optional. */ }

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element missing');
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
