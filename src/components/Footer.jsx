
const Footer = ({ cambiarVista }) => {
  // El footer está al final de la página: al ir a Contacto se sube al inicio
  const irAContacto = () => {
    cambiarVista('contacto')
    window.scrollTo(0, 0)
  }

  return (
    <footer className="footer">
      <div className="footer-contenido">
        <section className="footer-contacto">
          <span className="footer-etiqueta">CONTACTO</span>

          <h2>¿Trabajamos juntos?</h2>

          <button className="boton-primario" onClick={irAContacto}>
            Escríbeme →
          </button>
        </section>

        <section className="footer-informacion">
          <h3>Portafolio personal</h3>

          <p>Tecnología en Sistemas de Información</p>

          <p>Desarrollo de Apps asistido con IA</p>
        </section>

        <section className="footer-informacion">
          <h3>Información académica</h3>

          <p>
            Institución Universitaria Antonio José Camacho
          </p>

          <p>Cali, Colombia</p>
        </section>
      </div>

      <div className="footer-final">
        <p>
          © {new Date().getFullYear()} — Portafolio personal
        </p>

        <p>Desarrollado con React y Vite</p>
      </div>
    </footer>
  )
}

export default Footer
