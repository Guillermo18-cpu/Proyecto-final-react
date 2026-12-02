
const RedesSociales = () => {

  const redes = [
    {
      id: 1,
      nombre: 'GitHub',
      clase: 'github',
      enlace: 'https://github.com/Guillermo18-cpu'
    },
    {
      id: 2,
      nombre: 'LinkedIn',
      clase: 'linkedin',
      enlace: 'https://www.linkedin.com/in/juan-guillermo-sanchez-356a9b42b'
    }
  ]

  return (
    <section className="redes-sociales">

      <h2>Mis redes sociales</h2>

      <p>
        Conoce mis proyectos y conecta conmigo
        a través de mis perfiles profesionales.
      </p>

      <div className="redes-enlaces">

        {redes.map(red => (
          <a
            key={red.id}
            href={red.enlace}
            className={`red-social ${red.clase}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {red.nombre}
          </a>
        ))}

      </div>

    </section>
  )
}

export default RedesSociales
