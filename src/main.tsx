import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { applySystemTheme } from './lib/theme';
import '@fontsource/outfit/latin-600.css';
import './styles/tokens.css';
import './styles/base.css';

applySystemTheme();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
