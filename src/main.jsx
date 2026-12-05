
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import ProveedorChat from './context/ContextoChat.jsx'

// BrowserRouter envuelve toda la aplicación para poder usar rutas
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ProveedorChat>
        <App />
      </ProveedorChat>
    </BrowserRouter>
  </StrictMode>
)
