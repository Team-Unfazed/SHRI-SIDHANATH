import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './lib/tracking';
import RentPanvelPage from './pages/RentPanvelPage';
import './styles/tokens.css';
import './styles/base.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RentPanvelPage />
  </StrictMode>
);
