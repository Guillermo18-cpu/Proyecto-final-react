import './TarjetaProyecto.css'

// Color de la franja superior según la categoría (línea de diseño neobrutalista)
const coloresCategoria = {
  Web: 'amarillo',
  Datos: 'celeste',
  IA: 'rosa',
  Móvil: 'celeste',
  Automatización: 'amarillo'
}

// Tarjeta de un proyecto: muestra los 5 atributos obligatorios
// (título, descripción, categoría, año y tecnologías) y el botón para ver el detalle.
const TarjetaProyecto = ({ proyecto, verDetalle }) => {
  const color = coloresCategoria[proyecto.categoria] || 'amarillo'

  return (
    <article className="tarjeta-proyecto">
      <div className={`tarjeta-proyecto-franja ${color}`}>
        <span className="tarjeta-proyecto-categoria">
          {proyecto.categoria} · {proyecto.anio}
        </span>
      </div>

      <div className="tarjeta-proyecto-cuerpo">
        <h3>{proyecto.titulo}</h3>

        <p>{proyecto.descripcion}</p>

        <div className="tarjeta-proyecto-tecnologias">
          {proyecto.tecnologias.map((tecnologia) => (
            <span key={tecnologia} className="tarjeta-proyecto-chip">
              {tecnologia}
            </span>
          ))}
        </div>

        <button
          type="button"
          className="tarjeta-proyecto-boton"
          aria-label={`Ver detalle de ${proyecto.titulo}`}
          onClick={() => verDetalle(proyecto)}
        >
          Ver detalle →
        </button>
      </div>
    </article>
  )
}

export default TarjetaProyecto
