
const Estudios = ({ estudios }) => {

  return (
    <section className="stack-seccion">

      <h2>Formación académica</h2>

      <div className="estudios-tarjetas">

        {estudios.map(estudio => (
          <article
            className="tarjeta-estudio"
            key={estudio.id}
          >

            <span className="tecnologia-categoria">
              {estudio.estado}
            </span>

            <h3>{estudio.programa}</h3>

            {estudio.institucion && (
              <h4>{estudio.institucion}</h4>
            )}

            <p>{estudio.descripcion}</p>

          </article>
        ))}

      </div>

    </section>
  )
}

export default Estudios
