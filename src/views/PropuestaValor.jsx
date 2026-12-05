import { useState, useEffect } from 'react'

import Carrusel from '../components/Carrusel'
import TarjetaPersonal from '../components/TarjetaPersonal'
import fotoPerfil from '../assets/perfil.jpg'

import './PropuestaValor.css'

// Lo que hago fuera de la pantalla y qué le aporta a mi trabajo
const perfil = {
  nombre: 'Juan Guillermo Sanchez',
  foto: fotoPerfil,
  hobby: 'comer rico y jugar en la PlayStation.',
  aporte:
    'Los videojuegos me enseñaron a no rendirme en un nivel difícil: pruebo, fallo y vuelvo a intentar, igual que cuando corrijo un error en el código.'
}

const PropuestaValor = () => {
  // Razones del carrusel, cargadas desde public/datos/razones.json
  const [razones, setRazones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/datos/razones.json')
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('No fue posible cargar la propuesta de valor.')
        }

        return respuesta.json()
      })
      .then((datos) => setRazones(datos))
      .catch(() => setError('No fue posible cargar la propuesta de valor.'))
      .finally(() => setCargando(false))
  }, [])

  return (
    <section className="propuesta">
      {/* Título */}
      <div className="propuesta-encabezado">
        <span className="propuesta-etiqueta">★ PROPUESTA DE VALOR</span>

        <h1>
          Más que <span className="propuesta-resaltado">código</span>
        </h1>
      </div>

      {/* Sección principal: carrusel */}
      <section className="propuesta-principal" aria-label="Por qué trabajar conmigo">
        {cargando && <p className="propuesta-mensaje">Cargando...</p>}

        {error && <p className="mensaje-error">{error}</p>}

        {!cargando && !error && <Carrusel razones={razones} />}
      </section>

      {/* Sección secundaria: fuera de la pantalla */}
      <section className="propuesta-secundaria">
        <div className="personal-encabezado">
          <span className="personal-icono">★</span>

          <h2>Fuera de la pantalla</h2>

          <span className="personal-nota">lo que hago cuando no programo</span>
        </div>

        <TarjetaPersonal perfil={perfil} />
      </section>
    </section>
  )
}

export default PropuestaValor
