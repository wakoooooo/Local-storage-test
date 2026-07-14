import React, { useState, useEffect } from 'react';
import ProductForm from './components/ProductForm';
import ProductTable from './components/ProductTable';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const STORAGE_KEY = 'portal_electronico_productos';

function App() {
  const [products, setProducts] = useState([]);
  const [productToEdit, setProductToEdit] = useState(null);
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    const datos = localStorage.getItem(STORAGE_KEY);
    if (datos) {
      setProducts(JSON.parse(datos));
    }
  }, []);

  const guardarStorage = (lista) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    setProducts(lista);
  };

  const mostrarMensaje = (texto) => {
    setMensaje(texto);
    setTimeout(() => setMensaje(''), 3000);
  };

  const handleAgregar = (nuevoProducto) => {
    const existe = products.some((p) => p.codigo === nuevoProducto.codigo);
    if (existe) {
      alert('Ya existe un producto con ese código.');
      return;
    }
    const lista = [...products, nuevoProducto];
    guardarStorage(lista);
    mostrarMensaje('Producto agregado correctamente.');
  };

  const handleModificar = (productoActualizado) => {
    const lista = products.map((p) =>
      p.codigo === productoActualizado.codigo ? productoActualizado : p
    );
    guardarStorage(lista);
    setProductToEdit(null);
    mostrarMensaje('Producto actualizado correctamente.');
  };

  const handleEliminar = (codigo) => {
    const lista = products.filter((p) => p.codigo !== codigo);
    guardarStorage(lista);
    mostrarMensaje('Producto eliminado.');
  };

  const handleGuardar = (producto) => {
    if (productToEdit) {
      handleModificar(producto);
    } else {
      handleAgregar(producto);
    }
  };

  const handleCancelar = () => {
    setProductToEdit(null);
  };

  return (
    <div>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <span className="navbar-brand">Portal Electronico</span>
          <span className="text-white">Sistema de Gestion de Productos</span>
        </div>
      </nav>

      <div className="container mt-2">

        {mensaje && (
          <div className="alert alert-success">{mensaje}</div>
        )}

        <ProductForm
          onGuardar={handleGuardar}
          productToEdit={productToEdit}
          onCancelar={handleCancelar}
        />

        <ProductTable
          products={products}
          onEditar={setProductToEdit}
          onEliminar={handleEliminar}
        />

      </div>
    </div>
  );
}

export default App;
