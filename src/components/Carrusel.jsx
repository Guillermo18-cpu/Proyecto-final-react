import { useState, useEffect } from 'react'

// Cada cuánto avanza solo el carrusel (en milisegundos)
const INTERVALO = 5000

const Carrusel = ({ razones }) => {
  const [indiceActual, setIndiceActual] = useState(0)
  const [pausado, setPausado] = useState(false)

  const total = razones.length

  const anterior = () => {
    setIndiceActual((indice) => (indice === 0 ? total - 1 : indice - 1))
  }

  const siguiente = () => {
    setIndiceActual((indice) => (indice === total - 1 ? 0 : indice + 1))
  }

  // Avance automático. El cleanup (clearInterval) borra el temporizador
  // cuando cambia la diapositiva, se pausa o la vista se desmonta.
  useEffect(() => {
    if (pausado || total < 2) {
      return
    }

    const temporizador = setInterval(() => {
      setIndiceActual((indice) => (indice === total - 1 ? 0 : indice + 1))
    }, INTERVALO)

    return () => clearInterval(temporizador)
  }, [indiceActual, pausado, total])

  if (total === 0) {
    return null
  }

  const razon = razones[indiceActual]

  return (
    <div
      className="carrusel"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      <div className={`carrusel-diapositiva ${razon.color}`}>
        <button
          className="carrusel-flecha"
          onClick={anterior}
          aria-label="Razón anterior"
        >
          ‹
        </button>

        <div className="carrusel-texto">
          <span className="carrusel-contador">
            RAZÓN {indiceActual + 1} DE {total}
          </span>

          <h2>{razon.titulo}</h2>

          <p>{razon.texto}</p>
        </div>

        <button
          className="carrusel-flecha"
          onClick={siguiente}
          aria-label="Razón siguiente"
        >
          ›
        </button>
      </div>

      <div className="carrusel-puntos">
        {razones.map((item, indice) => (
          <button
            key={item.id}
            className={
              indice === indiceActual ? 'carrusel-punto activo' : 'carrusel-punto'
            }
            onClick={() => setIndiceActual(indice)}
            aria-label={`Ir a la razón ${indice + 1}`}
            aria-current={indice === indiceActual}
          />
        ))}
      </div>
    </div>
  )
}

export default Carrusel
