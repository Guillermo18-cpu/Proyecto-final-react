
import TarjetaBiografia from './TarjetaBiografia'

const Biografia = () => {

  const informacion = [
    {
      id: 1,
      titulo: 'Sobre mí',
      descripcion:
        'Tengo 20 años y resido en Cali, Colombia. Actualmente curso el séptimo y último semestre de Tecnología en Sistemas de Información en la UNIAJC. Me interesa el desarrollo de software y el aprendizaje continuo de nuevas tecnologías.'
    },
    {
      id: 2,
      titulo: 'Habilidades personales',
      descripcion:
        'Me caracterizo por ser una persona responsable, empática, con buena comunicación y capacidad para trabajar en equipo. Busco aportar soluciones y mantener buenas relaciones en los entornos laborales y académicos.'
    },
    {
      id: 3,
      titulo: 'Objetivos profesionales',
      descripcion:
        'Fortalecer mi pensamiento lógico y capacidad de resolución de problemas, adquirir nuevos conocimientos en programación y continuar creciendo profesionalmente como desarrollador de software.'
    }
  ]

  return (
    <section className="biografia">

      <h2>Sobre mí</h2>

      <p className="biografia-introduccion">
        Conoce un poco más sobre mi perfil personal,
        mis habilidades y mis objetivos profesionales.
      </p>

      <div className="biografia-tarjetas">

        {informacion.map(item => (
          <TarjetaBiografia
            key={item.id}
            numero={item.id}
            titulo={item.titulo}
            descripcion={item.descripcion}
          />
        ))}

      </div>

    </section>
  )
}

export default Biografia
