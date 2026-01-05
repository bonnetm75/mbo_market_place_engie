// import { StrictMode } from 'react'; // Disabled to prevent double API calls
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

// Telemetry removed for now - using backend OpenTelemetry only

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);