import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { FuelPage } from './pages/FuelPage';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FuelPage />
  </StrictMode>,
);
