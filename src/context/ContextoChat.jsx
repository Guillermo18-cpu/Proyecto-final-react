
import { createContext, useState, useEffect } from 'react'

export const ContextoChat = createContext(null)

export const mensajeInicial = {
  id: 1,
  rol: 'asistente',
  contenido: '¡Hola! Soy el asistente virtual de nuestro portafolio. ¿En qué puedo ayudarte?'
}

const CLAVE_HISTORIAL = 'historial-chat'

// Lee el historial guardado en esta pestaña; si no hay (o está dañado),
// la conversación empieza con el saludo
const leerHistorial = () => {
  try {
    const guardado = JSON.parse(sessionStorage.getItem(CLAVE_HISTORIAL))

    return Array.isArray(guardado) && guardado.length > 0
      ? guardado
      : [mensajeInicial]
  } catch {
    return [mensajeInicial]
  }
}

const ProveedorChat = ({ children }) => {

  const [mensajes, setMensajes] = useState(leerHistorial)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  // Cada vez que cambian los mensajes se guardan, para que
  // el historial no se pierda al recargar la página
  useEffect(() => {
    sessionStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(mensajes))
  }, [mensajes])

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
