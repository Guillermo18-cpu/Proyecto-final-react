// Paginación de la lista de proyectos: Anterior, números de página y Siguiente.
const Paginacion = ({ paginaActual, totalPaginas, cambiarPagina }) => {
  // Arreglo [1, 2, ..., totalPaginas] para pintar un botón por página
  const numeros = []

  for (let numero = 1; numero <= totalPaginas; numero++) {
    numeros.push(numero)
  }

  return (
    <nav className="paginacion" aria-label="Paginación de proyectos">
      <button
        type="button"
        onClick={() => cambiarPagina(paginaActual - 1)}
        disabled={paginaActual === 1}
      >
        ‹ Anterior
      </button>

      {numeros.map((numero) => (
        <button
          key={numero}
          type="button"
          className={numero === paginaActual ? 'paginacion-activa' : ''}
          aria-current={numero === paginaActual ? 'page' : undefined}
          onClick={() => cambiarPagina(numero)}
        >
          {numero}
        </button>
      ))}

      <button
        type="button"
        onClick={() => cambiarPagina(paginaActual + 1)}
        disabled={paginaActual === totalPaginas}
      >
        Siguiente ›
      </button>

      <span className="paginacion-texto">
        Página {paginaActual} de {totalPaginas}
      </span>
    </nav>
  )
}

export default Paginacion
