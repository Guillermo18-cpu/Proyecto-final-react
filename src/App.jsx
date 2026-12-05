
import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Presentacion from './views/Presentacion'
import StackTecnologico from './views/StackTecnologico'
import Contacto from './views/Contacto'
import Proyectos from './views/Proyectos'
import PropuestaValor from './views/PropuestaValor'

const App = () => {
  const [vistaActual, setVistaActual] = useState('inicio')

  return (
    <>
      <Navbar
        vistaActual={vistaActual}
        cambiarVista={setVistaActual}
      />

      <main className="contenido-principal">
        {vistaActual === 'inicio' && (
          <Presentacion cambiarVista={setVistaActual} />
        )}

        {vistaActual === 'proyectos' && (
          <Proyectos />
        )}

        {vistaActual === 'stack' && (
          <StackTecnologico />
        )}

        {vistaActual === 'propuesta' && (
          <PropuestaValor />
        )}

        {vistaActual === 'contacto' && (
          <Contacto />
        )}
      </main>

      <Footer cambiarVista={setVistaActual} />
    </>
  )
}

export default App
