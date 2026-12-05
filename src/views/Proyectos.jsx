import { useState, useEffect } from 'react'

import FiltrosProyectos from '../components/FiltrosProyectos'
import TarjetaProyecto from '../components/TarjetaProyecto'
import Paginacion from '../components/Paginacion'
import DetalleProyecto from '../components/DetalleProyecto'

import './Proyectos.css'

const PROYECTOS_POR_PAGINA = 10

// Pasa el texto a minúsculas y le quita las tildes,
// para que buscar "linea" encuentre "Tienda en línea"
const normalizarTexto = (texto) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()

const Proyectos = () => {
  // Datos cargados desde public/datos/proyectos.json
  const [proyectos, setProyectos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  // Lo que el usuario va eligiendo o escribiendo en los filtros
  const [categoria, setCategoria] = useState('Todas')
  const [busqueda, setBusqueda] = useState('')

  // Filtros aplicados: solo cambian al pulsar "Filtrar"
  const [filtrosAplicados, setFiltrosAplicados] = useState({
    categoria: 'Todas',
    busqueda: ''
  })

  const [paginaActual, setPaginaActual] = useState(1)
  const [proyectoSeleccionado, setProyectoSeleccionado] = useState(null)

  // [] = se ejecuta una sola vez, cuando la vista se monta
  useEffect(() => {
    fetch('/datos/proyectos.json')
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('No fue posible cargar los proyectos.')
        }

        return respuesta.json()
      })
      .then((datos) => setProyectos(datos))
      .catch(() => setError('No fue posible cargar los proyectos.'))
      .finally(() => setCargando(false))
  }, [])

  // Opciones del selector: categorías sin repetir, tomadas de los datos
  const categorias = []

  proyectos.forEach((proyecto) => {
    if (!categorias.includes(proyecto.categoria)) {
      categorias.push(proyecto.categoria)
    }
  })

  const proyectosFiltrados = proyectos.filter((proyecto) => {
    const cumpleCategoria =
      filtrosAplicados.categoria === 'Todas' ||
      proyecto.categoria === filtrosAplicados.categoria

    const cumpleBusqueda = normalizarTexto(proyecto.titulo).includes(
      normalizarTexto(filtrosAplicados.busqueda)
    )

    return cumpleCategoria && cumpleBusqueda
  })

  // Paginación: se calcula en cada render a partir de la página actual
  const totalPaginas = Math.max(
    1,
    Math.ceil(proyectosFiltrados.length / PROYECTOS_POR_PAGINA)
  )

  const inicio = (paginaActual - 1) * PROYECTOS_POR_PAGINA

  const proyectosDePagina = proyectosFiltrados.slice(
    inicio,
    inicio + PROYECTOS_POR_PAGINA
  )

  const filtrar = () => {
    setFiltrosAplicados({ categoria, busqueda })
    setPaginaActual(1)
  }

  // Al cambiar de página se vuelve al inicio para ver la nueva lista desde arriba
  const cambiarPagina = (numero) => {
    setPaginaActual(numero)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const limpiarFiltros = () => {
    setCategoria('Todas')
    setBusqueda('')
    setFiltrosAplicados({ categoria: 'Todas', busqueda: '' })
    setPaginaActual(1)
  }

  return (
    <section className="proyectos">
      <div className="proyectos-encabezado">
        <span className="proyectos-icono">★</span>

        <h1>Mis proyectos</h1>

        {/* El contador solo aparece cuando ya cargaron los proyectos */}
        {!cargando && !error && (
          <span className="proyectos-conteo">
            {proyectosFiltrados.length}{' '}
            {proyectosFiltrados.length === 1 ? 'proyecto' : 'proyectos'} ·{' '}
            {PROYECTOS_POR_PAGINA} por página
          </span>
        )}
      </div>

      {cargando && <p className="proyectos-mensaje">Cargando proyectos...</p>}

      {error && <p className="mensaje-error">{error}</p>}

      {!cargando && !error && (
        <>
          <FiltrosProyectos
            categorias={categorias}
            categoria={categoria}
            busqueda={busqueda}
            cambiarCategoria={setCategoria}
            cambiarBusqueda={setBusqueda}
            filtrar={filtrar}
            limpiarFiltros={limpiarFiltros}
          />

          {proyectosFiltrados.length === 0 ? (
            <p className="proyectos-mensaje">
              Ningún proyecto cumple con los filtros seleccionados.
            </p>
          ) : (
            <>
              <div className="proyectos-tarjetas">
                {proyectosDePagina.map((proyecto) => (
                  <TarjetaProyecto
                    key={proyecto.id}
                    proyecto={proyecto}
                    verDetalle={setProyectoSeleccionado}
                  />
                ))}
              </div>

              <Paginacion
                paginaActual={paginaActual}
                totalPaginas={totalPaginas}
                cambiarPagina={cambiarPagina}
              />
            </>
          )}
        </>
      )}

      <DetalleProyecto
        proyecto={proyectoSeleccionado}
        cerrar={() => setProyectoSeleccionado(null)}
      />
    </section>
  )
}

export default Proyectos
