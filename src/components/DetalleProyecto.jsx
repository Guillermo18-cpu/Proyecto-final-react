// Sidebar "Ver detalle": muestra los 8 atributos del proyecto seleccionado.
const DetalleProyecto = ({ proyecto, cerrar }) => {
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
    repositorio
  } = proyecto

  // Atributos que se muestran en filas (título y descripción van arriba)
  const atributos = [
    { nombre: 'Categoría', valor: categoria },
    { nombre: 'Año', valor: anio },
    { nombre: 'Tecnologías', valor: tecnologias.join(' · ') },
    { nombre: 'Estado', valor: estado },
    { nombre: 'Cliente', valor: cliente }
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

          <div className="detalle-fila">
            <dt>Repositorio</dt>
            <dd>
              <a href={repositorio} target="_blank" rel="noopener noreferrer">
                Ver en GitHub ↗
              </a>
            </dd>
          </div>
        </dl>
      </aside>
    </>
  )
}

export default DetalleProyecto
