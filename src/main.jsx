
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ProveedorChat from './context/ContextoChat.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProveedorChat>
      <App />
    </ProveedorChat>
  </StrictMode>
)
