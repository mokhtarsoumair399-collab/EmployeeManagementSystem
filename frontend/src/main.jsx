import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import './styles.css';

// This is the React entry point. It mounts the app into the #root div in index.html.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* BrowserRouter enables normal URL-based navigation for React Router. */}
    <BrowserRouter>
      <App />
      {/* Toaster renders success/error notifications triggered anywhere in the app. */}
      <Toaster position="top-right" toastOptions={{ duration: 3200 }} />
    </BrowserRouter>
  </React.StrictMode>
);
