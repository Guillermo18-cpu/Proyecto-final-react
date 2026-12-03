// Sección de filtros de la vista de proyectos.
// Filtro 1: selector de categoría. Filtro 2 (libre elección): búsqueda por título.
// Los valores escritos solo se aplican al pulsar "Filtrar".
const FiltrosProyectos = ({
  categorias,
  categoria,
  busqueda,
  cambiarCategoria,
  cambiarBusqueda,
  filtrar,
  limpiarFiltros
}) => {
  const manejarEnvio = (evento) => {
    // Evita que el formulario recargue la página
    evento.preventDefault()
    filtrar()
  }

  return (
    <form className="filtros-proyectos" onSubmit={manejarEnvio}>
      <label className="filtros-campo">
        <span>Categoría</span>
        <select
          value={categoria}
          onChange={(evento) => cambiarCategoria(evento.target.value)}
        >
          <option value="Todas">Todas</option>
          {categorias.map((nombre) => (
            <option key={nombre} value={nombre}>
              {nombre}
            </option>
          ))}
        </select>
      </label>

      <label className="filtros-campo filtros-campo-busqueda">
        <span>Buscar por título</span>
        <input
          type="text"
          placeholder="ej: tienda"
          value={busqueda}
          onChange={(evento) => cambiarBusqueda(evento.target.value)}
        />
      </label>

      <div className="filtros-botones">
        <button type="submit" className="boton-filtrar">
          Filtrar
        </button>

        <button type="button" className="boton-limpiar" onClick={limpiarFiltros}>
          Limpiar filtros
        </button>
      </div>
    </form>
  )
}

export default FiltrosProyectos
