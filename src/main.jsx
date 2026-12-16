import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './lib/tracking';
import App from './App';
import './styles/tokens.css';
import './styles/base.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
