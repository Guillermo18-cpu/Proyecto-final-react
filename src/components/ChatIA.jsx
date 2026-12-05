
import { useState, useEffect, useContext } from 'react'
import {
  ContextoChat,
  mensajeInicial
} from '../context/ContextoChat'

const ChatIA = () => {

  const {
    mensajes,
    setMensajes,
    cargando,
    setCargando,
    error,
    setError
  } = useContext(ContextoChat)

  const [mensaje, setMensaje] = useState('')

  // Cada vez que llega un mensaje (o el aviso de "escribiendo"),
  // la caja del chat baja sola hasta el último
  useEffect(() => {
    const caja = document.querySelector('.chat-mensajes')

    if (caja) {
      caja.scrollTop = caja.scrollHeight
    }
  }, [mensajes, cargando, error])

  const enviarMensaje = (evento) => {

    evento.preventDefault()

    if (mensaje.trim() === '' || cargando) {
      return
    }

    const nuevoMensaje = {
      id: Date.now(),
      rol: 'usuario',
      contenido: mensaje.trim()
    }

    const historial = [...mensajes, nuevoMensaje]

    setMensajes(historial)
    setMensaje('')
    setCargando(true)
    setError('')

    fetch('/api/chat', {
      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({
        mensajes: historial.slice(-6)
      })
    })

      .then(respuesta => {

        // Si el servidor del chat no está encendido la respuesta
        // no trae JSON: se usa un objeto vacío para mostrar un aviso claro
        return respuesta.json().catch(() => ({})).then(datos => {

          if (!respuesta.ok) {
            throw new Error(
              datos.error ||
                'El asistente no está disponible en este momento. Puedes usar el formulario de contacto.'
            )
          }

          return datos
        })
      })

      .then(datos => {

        const respuestaIA = {
          id: Date.now(),
          rol: 'asistente',
          contenido: datos.respuesta
        }

        setMensajes(anteriores => [
          ...anteriores,
          respuestaIA
        ])
      })

      .catch(error => {
        setError(error.message)
      })

      .finally(() => {
        setCargando(false)
      })
  }

  const limpiarConversacion = () => {
    setMensajes([mensajeInicial])
    setMensaje('')
    setError('')
  }

  return (
    <section className="chat-contenedor">

      <div className="chat-encabezado">

        <h2>Asistente virtual</h2>

        <span className="chat-estado">
          {cargando
            ? 'Generando respuesta...'
            : 'Asistente con Gemini'}
        </span>

        <button
          type="button"
          className="chat-limpiar"
          onClick={limpiarConversacion}
          disabled={cargando}
        >
          Limpiar
        </button>

      </div>

      <div className="chat-mensajes">

        {mensajes.map(item => (
          <article
            key={item.id}
            className={`chat-mensaje ${item.rol}`}
          >

            <span className="chat-autor">
              {item.rol === 'usuario'
                ? 'Tú'
                : 'Asistente'}
            </span>

            <p>{item.contenido}</p>

          </article>
        ))}

        {cargando && (
          <p role="status">
            El asistente está escribiendo...
          </p>
        )}

        {error && (
          <p className="campo-error" role="alert">
            {error}
          </p>
        )}

      </div>

      <form
        className="chat-formulario"
        onSubmit={enviarMensaje}
      >

        <input
          type="text"
          value={mensaje}
          onChange={evento => setMensaje(evento.target.value)}
          placeholder="Escribe tu pregunta..."
          maxLength={500}
          disabled={cargando}
        />

        <button
          type="submit"
          className="boton-primario"
          disabled={cargando || mensaje.trim() === ''}
        >
          {cargando ? 'Enviando...' : 'Enviar'}
        </button>

      </form>

      <p className="chat-aviso">
        Asistente virtual impulsado por Google Gemini.
      </p>

    </section>
  )
}

export default ChatIA
