const vacio = (v) => v === undefined || v === null || String(v).trim() === '';
const resultado = (errores) => ({
  valido: Object.keys(errores).length === 0,
  errores
});

function texto(errores, formulario, campo, etiqueta, max) {
  if (vacio(formulario[campo])) {
    errores[campo] = `${etiqueta} es obligatorio`;
  } else if (String(formulario[campo]).length > max) {
    errores[campo] = `${etiqueta}: máximo ${max} caracteres`;
  }
}

function validarCategoria(formulario) {
  const errores = {};
  texto(errores, formulario, 'nombre', 'El nombre', 50);
  texto(errores, formulario, 'descripcion', 'La descripción', 150);
  return resultado(errores);
}

function validarProducto(formulario) {
  const errores = {};
  texto(errores, formulario, 'nombre', 'El nombre', 150);
  if (vacio(formulario.precio) || isNaN(Number(formulario.precio)) || Number(formulario.precio) <= 0) {
    errores.precio = 'El precio debe ser mayor a cero';
  }
  if (vacio(formulario.stock_min) || !Number.isInteger(Number(formulario.stock_min)) || Number(formulario.stock_min) < 0) {
    errores.stock_min = 'El stock mínimo debe ser un entero mayor o igual a cero';
  }
  if (vacio(formulario.categoria_id)) {
    errores.categoria_id = 'Seleccione una categoría';
  }
  return resultado(errores);
}

function validarEntrada(formulario) {
  const errores = {};
  if (vacio(formulario.entra_producto_id)) {
    errores.entra_producto_id = 'Seleccione un producto';
  }
  if (vacio(formulario.entra_cantidad) || !Number.isInteger(Number(formulario.entra_cantidad)) || Number(formulario.entra_cantidad) <= 0) {
    errores.entra_cantidad = 'La cantidad debe ser un entero mayor a cero';
  }
  texto(errores, formulario, 'entra_factura', 'La factura', 100);
  texto(errores, formulario, 'entra_stand', 'El stand', 50);
  texto(errores, formulario, 'entra_ubicacion', 'La ubicación', 100);
  return resultado(errores);
}

const limpiarCategoria = (formulario) => ({
  nombre: formulario.nombre.trim(),
  descripcion: formulario.descripcion.trim()
});

const limpiarProducto = (formulario) => ({
  nombre: formulario.nombre.trim(),
  descripcion: (formulario.descripcion || '').trim(),
  precio: Number(formulario.precio),
  stock_min: Number(formulario.stock_min),
  categoria_id: Number(formulario.categoria_id),
  disponible: Boolean(formulario.disponible)
});

const limpiarEntrada = (formulario) => ({
  entra_producto_id: Number(formulario.entra_producto_id),
  entra_cantidad: Number(formulario.entra_cantidad),
  entra_factura: formulario.entra_factura.trim(),
  entra_stand: formulario.entra_stand.trim(),
  entra_ubicacion: formulario.entra_ubicacion.trim()
});
