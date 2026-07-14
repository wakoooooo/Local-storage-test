import React from 'react';

// SearchBar: campo de búsqueda para filtrar productos en tiempo real
function SearchBar({ searchTerm, onSearchChange, totalProducts, filteredCount }) {
  return (
    <div className="d-flex flex-column flex-md-row align-items-md-center gap-3 mb-3">

      {/* Input de búsqueda con ícono */}
      <div className="input-group flex-grow-1" style={{ maxWidth: '420px' }}>
        <span className="input-group-text bg-white border-end-0">
          <i className="bi bi-search text-secondary"></i>
        </span>
        <input
          type="text"
          id="search-input"
          className="form-control border-start-0 ps-0"
          placeholder="Buscar por código, producto o descripción..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {/* Botón para limpiar la búsqueda */}
        {searchTerm && (
          <button
            className="btn btn-outline-secondary border-start-0"
            type="button"
            title="Limpiar búsqueda"
            onClick={() => onSearchChange('')}
          >
            <i className="bi bi-x-lg"></i>
          </button>
        )}
      </div>

      {/* Contador de resultados */}
      <div className="text-muted small">
        {searchTerm ? (
          <span>
            <strong>{filteredCount}</strong> de <strong>{totalProducts}</strong> productos encontrados
          </span>
        ) : (
          <span>
            Total: <strong>{totalProducts}</strong> producto{totalProducts !== 1 ? 's' : ''}
          </span>
        )}
      </div>

    </div>
  );
}

export default SearchBar;
