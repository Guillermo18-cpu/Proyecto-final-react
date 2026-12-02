
import imagenPerfil from '../assets/perfil.jpg'

const Banner = ({ cambiarVista }) => {
  return (
    <section className="banner">

      <article className="banner-informacion">

        <span className="banner-etiqueta">
          PORTAFOLIO PROFESIONAL
        </span>

        <h1>Hola, soy Juan Guillermo Sanchez</h1>

        <h2>
          Estudiante de Tecnología en Sistemas de Información
        </h2>

        <p>
          Soy estudiante de séptimo semestre, con experiencia
          en desarrollo de software, bases de datos e
          integración de APIs REST. Me interesa fortalecer
          mi lógica de programación y construir soluciones
          tecnológicas funcionales que respondan a
          necesidades reales.
        </p>

        <div className="banner-botones">

          <button
            className="boton-primario"
            onClick={() => cambiarVista('proyectos')}
          >
            Ver proyectos
          </button>

          <button
            className="boton-secundario"
            onClick={() => cambiarVista('contacto')}
          >
            Contáctame
          </button>

        </div>

      </article>

      <div className="banner-imagen">
        <img
          src={imagenPerfil}
          alt="Juan Guillermo Sanchez"
        />
      </div>

    </section>
  )
}

export default Banner
