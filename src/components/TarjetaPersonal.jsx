const TarjetaPersonal = ({ perfil }) => {
  return (
    <article className="tarjeta-personal">
      <figure className="personal-foto">
        <img src={perfil.foto} alt={`Foto de ${perfil.nombre}`} />

        <figcaption>{perfil.nombre}</figcaption>
      </figure>

      <div className="personal-texto">
        <h3>{perfil.nombre}</h3>

        <p>
          <strong>Hobby:</strong> {perfil.hobby}
        </p>

        {/* El dato curioso es opcional: solo se muestra si existe */}
        {perfil.datoCurioso && (
          <p>
            <strong>Dato curioso:</strong> {perfil.datoCurioso}
          </p>
        )}

        <p className="personal-aporte">{perfil.aporte}</p>
      </div>
    </article>
  )
}

export default TarjetaPersonal
