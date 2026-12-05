import { NavLink } from 'react-router'

// Enlaces del menú: NavLink marca con la clase "activo" la ruta actual
const enlaces = [
  { ruta: '/', texto: 'Inicio' },
  { ruta: '/proyectos', texto: 'Proyectos' },
  { ruta: '/stack', texto: 'Stack tecnológico' },
  { ruta: '/propuesta', texto: 'Propuesta de valor' },
  { ruta: '/contacto', texto: 'Contacto' }
]

const Navbar = () => {
  return (
    <header className="header">
      <nav className="navbar">
        <span className="logo">Portafolio</span>

        <ul className="nav-lista">
          {enlaces.map((enlace) => (
            <li key={enlace.ruta}>
              <NavLink
                to={enlace.ruta}
                end={enlace.ruta === '/'}
                className={({ isActive }) => (isActive ? 'activo' : '')}
              >
                {enlace.texto}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
