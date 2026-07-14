import React, { useState, useEffect } from 'react';

function ProductForm({ onGuardar, productToEdit, onCancelar }) {

  const estadoInicial = {
    codigo: '',
    producto: '',
    descripcion: '',
    precio: '',
    cantidad: '',
    descuento: '',
  };

  const [formData, setFormData] = useState(estadoInicial);
  const [error, setError] = useState('');

  useEffect(() => {
    if (productToEdit) {
      setFormData(productToEdit);
    } else {
      setFormData(estadoInicial);
    }
    setError('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productToEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.codigo || !formData.producto || !formData.descripcion ||
        !formData.precio || !formData.cantidad || formData.descuento === '') {
      setError('Todos los campos son obligatorios.');
      return;
    }

    if (isNaN(formData.precio) || Number(formData.precio) < 0) {
      setError('El precio debe ser un numero positivo.');
      return;
    }

    if (isNaN(formData.cantidad) || Number(formData.cantidad) < 0) {
      setError('La cantidad debe ser un numero positivo.');
      return;
    }

    if (isNaN(formData.descuento) || Number(formData.descuento) < 0 || Number(formData.descuento) > 100) {
      setError('El descuento debe estar entre 0 y 100.');
      return;
    }

    setError('');
    onGuardar({
      ...formData,
      precio: parseFloat(formData.precio),
      cantidad: parseInt(formData.cantidad),
      descuento: parseFloat(formData.descuento),
    });
    setFormData(estadoInicial);
  };

  const handleCancelar = () => {
    setFormData(estadoInicial);
    setError('');
    onCancelar();
  };

  return (
    <div className="card mb-2">
      <div className="card-header bg-primary text-white py-2">
        <h5 className="mb-0">
          {productToEdit ? 'Modificar Producto' : 'Agregar Producto'}
        </h5>
      </div>
      <div className="card-body">

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="row">

            <div className="col-md-6 mb-2">
              <label className="form-label">Código</label>
              <input
                type="text"
                name="codigo"
                className="form-control"
                placeholder="Ej: ELEC-001"
                value={formData.codigo}
                onChange={handleChange}
                disabled={!!productToEdit}
              />
              {productToEdit && (
                <small className="text-muted">El código no se puede modificar.</small>
              )}
            </div>

            <div className="col-md-6 mb-2">
              <label className="form-label">Producto</label>
              <input
                type="text"
                name="producto"
                className="form-control"
                placeholder="Nombre del producto"
                value={formData.producto}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 mb-2">
              <label className="form-label">Descripción</label>
              <textarea
                name="descripcion"
                className="form-control"
                placeholder="Descripcion del producto"
                rows="1"
                value={formData.descripcion}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4 mb-2">
              <label className="form-label">Precio</label>
              <input
                type="number"
                name="precio"
                className="form-control"
                placeholder="0.00"
                min="0"
                step="0.01"
                value={formData.precio}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4 mb-2">
              <label className="form-label">Cantidad</label>
              <input
                type="number"
                name="cantidad"
                className="form-control"
                placeholder="0"
                min="0"
                value={formData.cantidad}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4 mb-2">
              <label className="form-label">Descuento (%)</label>
              <input
                type="number"
                name="descuento"
                className="form-control"
                placeholder="0"
                min="0"
                max="100"
                value={formData.descuento}
                onChange={handleChange}
              />
            </div>

          </div>

          <button type="submit" className="btn btn-primary me-2">
            {productToEdit ? 'Guardar Cambios' : 'Agregar'}
          </button>
          {productToEdit && (
            <button type="button" className="btn btn-secondary" onClick={handleCancelar}>
              Cancelar
            </button>
          )}

        </form>
      </div>
    </div>
  );
}

export default ProductForm;
