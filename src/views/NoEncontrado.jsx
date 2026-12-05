import { Link, useLocation } from 'react-router'

import './NoEncontrado.css'

// Se muestra cuando la dirección no coincide con ninguna ruta
const NoEncontrado = () => {
  const { pathname } = useLocation()

  return (
    <section className="no-encontrado">
      <span className="no-encontrado-codigo">404</span>

      <h1>Página no encontrada</h1>

      <p>
        La dirección <code>{pathname}</code> no existe en este portafolio.
      </p>

      <div className="no-encontrado-botones">
        <Link className="boton-primario" to="/">
          Volver al inicio
        </Link>

        <Link className="boton-secundario" to="/proyectos">
          Ver proyectos
        </Link>
      </div>
    </section>
  )
}

export default NoEncontrado
