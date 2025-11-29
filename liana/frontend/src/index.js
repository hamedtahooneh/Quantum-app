import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Keep or replace with your global styles
import App from './App';
import { AuthProvider } from './context/AuthContext';
import './i18n'; // Import the i18next configuration

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
