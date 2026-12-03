
import { useState, useEffect } from 'react'

import TarjetaTecnologia from '../components/TarjetaTecnologia'
import HerramientasIA from '../components/HerramientasIA'
import Timeline from '../components/Timeline'
import Estudios from '../components/Estudios'

const StackTecnologico = () => {

  const [tecnologias, setTecnologias] = useState([])
  const [herramientas, setHerramientas] = useState([])
  const [experiencias, setExperiencias] = useState([])
  const [estudios, setEstudios] = useState([])

  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const conocimientos = [
    'Java',
    'PHP',
    'C#',
    'HTML',
    'CSS',
    'Git'
  ]

  useEffect(() => {

    const cargarDatos = (ruta) => {

      return fetch(ruta)
        .then(respuesta => {

          if (!respuesta.ok) {
            throw new Error(
              'No fue posible cargar la información.'
            )
          }

          return respuesta.json()
        })
    }

    Promise.all([
      cargarDatos('/datos/tecnologias.json'),
      cargarDatos('/datos/herramientasIA.json'),
      cargarDatos('/datos/experiencias.json'),
      cargarDatos('/datos/estudios.json')
    ])

      .then(datos => {

        setTecnologias(datos[0])
        setHerramientas(datos[1])
        setExperiencias(datos[2])
        setEstudios(datos[3])

      })

      .catch(error => {
        setError(error.message)
      })

      .finally(() => {
        setCargando(false)
      })

  }, [])

  return (
    <section className="stack-tecnologico">

      <div className="stack-encabezado">

        <h1>Stack tecnológico y estudios</h1>

        <p>
          Conoce las tecnologías, herramientas,
          experiencias laborales y formación académica
          que hacen parte de mi perfil profesional.
        </p>

      </div>

      {cargando && (
        <p>Cargando información...</p>
      )}

      {error && (
        <p className="mensaje-error">
          {error}
        </p>
      )}

      {!cargando && !error && (
        <>

          <section className="stack-seccion">

            <h2>Tecnologías que manejo</h2>

            <div className="tecnologias-tarjetas">

              {tecnologias.map(tecnologia => (
                <TarjetaTecnologia
                  key={tecnologia.id}
                  nombre={tecnologia.nombre}
                  categoria={tecnologia.categoria}
                  descripcion={tecnologia.descripcion}
                  imagen={tecnologia.imagen}
                />
              ))}

            </div>

            <h3>Conocimientos complementarios</h3>

            <p>
              {conocimientos.join(' · ')}
            </p>

          </section>

          <HerramientasIA
            herramientas={herramientas}
          />

          <Timeline
            experiencias={experiencias}
          />

          <Estudios
            estudios={estudios}
          />

        </>
      )}

    </section>
  )
}

export default StackTecnologico
