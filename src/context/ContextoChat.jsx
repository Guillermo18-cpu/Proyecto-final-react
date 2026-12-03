
import { createContext, useState } from 'react'

export const ContextoChat = createContext(null)

export const mensajeInicial = {
  id: 1,
  rol: 'asistente',
  contenido: '¡Hola! Soy el asistente virtual de nuestro portafolio. ¿En qué puedo ayudarte?'
}

const ProveedorChat = ({ children }) => {

  const [mensajes, setMensajes] = useState([mensajeInicial])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  return (
    <ContextoChat.Provider
      value={{
        mensajes,
        setMensajes,
        cargando,
        setCargando,
        error,
        setError
      }}
    >
      {children}
    </ContextoChat.Provider>
  )
}

export default ProveedorChat
