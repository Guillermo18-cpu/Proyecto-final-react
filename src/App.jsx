import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Presentacion from './views/Presentacion'
import Proyectos from './views/Proyectos'
import StackTecnologico from './views/StackTecnologico'
import PropuestaValor from './views/PropuestaValor'
import Contacto from './views/Contacto'
import NoEncontrado from './views/NoEncontrado'

// Nombre de cada página para el título de la pestaña del navegador
const titulosPagina = {
  '/': 'Inicio',
  '/proyectos': 'Proyectos',
  '/stack': 'Stack tecnológico',
  '/propuesta': 'Propuesta de valor',
  '/contacto': 'Contacto'
}

const App = () => {
  const { pathname } = useLocation()

  // Cada vez que cambia la ruta, la página vuelve al inicio
  // y el título de la pestaña dice en qué página estás
  useEffect(() => {
    window.scrollTo(0, 0)

    const pagina = titulosPagina[pathname] || 'Página no encontrada'
    document.title = `${pagina} | Juan Guillermo Sanchez`
  }, [pathname])

  return (
    <>
      <Navbar />

      <main className="contenido-principal">
        <Routes>
          <Route path="/" element={<Presentacion />} />
          <Route path="/proyectos" element={<Proyectos />} />
          <Route path="/stack" element={<StackTecnologico />} />
          <Route path="/propuesta" element={<PropuestaValor />} />
          <Route path="/contacto" element={<Contacto />} />

          {/* Cualquier otra dirección muestra la página de error */}
          <Route path="*" element={<NoEncontrado />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App
