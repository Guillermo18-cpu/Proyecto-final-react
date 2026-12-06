import { useEffect } from 'react'

// Sidebar "Ver detalle": muestra los 8 atributos del proyecto seleccionado.
const DetalleProyecto = ({ proyecto, cerrar }) => {
  // Mientras el panel está abierto, la tecla Escape también lo cierra.
  // El efecto va antes del "return null" porque los hooks no pueden ir después.
  useEffect(() => {
    if (!proyecto) {
      return
    }

    const cerrarConEscape = (evento) => {
      if (evento.key === 'Escape') {
        cerrar()
      }
    }

    window.addEventListener('keydown', cerrarConEscape)

    // Limpieza: se quita el evento al cerrar el panel
    return () => window.removeEventListener('keydown', cerrarConEscape)
  }, [proyecto, cerrar])

  // Renderizado condicional: sin proyecto seleccionado no se muestra nada
  if (!proyecto) {
    return null
  }

  const {
    titulo,
    descripcion,
    categoria,
    anio,
    tecnologias,
    estado,
    cliente,
    duracion
  } = proyecto

  // Atributos que se muestran en filas (título y descripción van arriba)
  const atributos = [
    { nombre: 'Categoría', valor: categoria },
    { nombre: 'Año', valor: anio },
    { nombre: 'Tecnologías', valor: tecnologias.join(' · ') },
    { nombre: 'Estado', valor: estado },
    { nombre: 'Cliente', valor: cliente },
    { nombre: 'Duración', valor: duracion }
  ]

  return (
    <>
      {/* Al hacer clic fuera del panel también se cierra */}
      <div className="detalle-fondo" onClick={cerrar}></div>

      <aside className="detalle-proyecto" aria-label={`Detalle de ${titulo}`}>
        <div className="detalle-encabezado">
          <span className="detalle-etiqueta">DETALLE</span>

          <button type="button" className="detalle-cerrar" onClick={cerrar}>
            ✕ Cerrar
          </button>
        </div>

        <div className="detalle-imagen">{categoria}</div>

        <h2>{titulo}</h2>

        <p className="detalle-descripcion">{descripcion}</p>

        <dl className="detalle-atributos">
          {atributos.map((atributo) => (
            <div key={atributo.nombre} className="detalle-fila">
              <dt>{atributo.nombre}</dt>
              <dd>{atributo.valor}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </>
  )
}

export default DetalleProyecto
