import React, { useState } from 'react';

// ProductTable: muestra la lista de productos y permite buscar, editar y eliminar
function ProductTable({ products, onEditar, onEliminar }) {

  const [busqueda, setBusqueda] = useState('');

  // Filtra los productos segun el texto ingresado en el buscador
  const productosFiltrados = products.filter((p) => {
    const termino = busqueda.toLowerCase();
    return (
      p.codigo.toLowerCase().includes(termino) ||
      p.producto.toLowerCase().includes(termino) ||
      p.descripcion.toLowerCase().includes(termino)
    );
  });

  // Pide confirmacion antes de eliminar
  const handleEliminar = (codigo) => {
    const confirmar = window.confirm('¿Está seguro que desea eliminar este producto?');
    if (confirmar) {
      onEliminar(codigo);
    }
  };

  return (
    <div className="card mb-2">
      <div className="card-header bg-dark text-white py-2">
        <h5 className="mb-0">Listado de Productos</h5>
      </div>
      <div className="card-body">

        {/* Campo de busqueda */}
        <div className="mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Buscar por código, producto o descripción..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        {/* Tabla de productos */}
        <table className="table table-bordered table-hover table-sm">
          <thead className="table-dark">
            <tr>
              <th>Código</th>
              <th>Producto</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Descuento</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productosFiltrados.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center text-muted py-3">
                  No hay productos para mostrar.
                </td>
              </tr>
            ) : (
              productosFiltrados.map((producto) => (
                <tr key={producto.codigo}>
                  <td>{producto.codigo}</td>
                  <td>{producto.producto}</td>
                  <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{producto.descripcion}</td>
                  <td>${parseFloat(producto.precio).toFixed(2)}</td>
                  <td>{producto.cantidad}</td>
                  <td>{producto.descuento}%</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-1"
                      onClick={() => onEditar(producto)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleEliminar(producto.codigo)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Total de productos registrados */}
        <p className="text-muted small mb-0">
          Total de productos: {products.length}
        </p>

      </div>
    </div>
  );
}

export default ProductTable;
