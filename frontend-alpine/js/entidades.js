const entidades = {
  productos: {
    titulo: 'Productos',
    singular: 'producto',
    api: api.productos,
    relaciones: ['categorias'],
    columnas: [
      { clave: 'id', titulo: 'ID' },
      { clave: 'nombre', titulo: 'Nombre' },
      { clave: 'categoria_nombre', titulo: 'Categoría' },
      { clave: 'precio', titulo: 'Precio', formato: 'moneda' },
      { clave: 'stock_min', titulo: 'Stock mín.' },
      { clave: 'disponible', titulo: 'Disponible', formato: 'sino' }
    ],
    campos: [
      { nombre: 'nombre', etiqueta: 'Nombre', tipo: 'text' },
      { nombre: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea' },
      { nombre: 'precio', etiqueta: 'Precio', tipo: 'number', step: '0.01' },
      { nombre: 'stock_min', etiqueta: 'Stock mínimo', tipo: 'number', step: '1' },
      { nombre: 'categoria_id', etiqueta: 'Categoría', tipo: 'select', origen: 'categorias', texto: 'nombre' },
      { nombre: 'disponible', etiqueta: 'Disponible', tipo: 'checkbox' }
    ],
    vacio: () => ({ nombre: '', descripcion: '', precio: '', stock_min: '', categoria_id: '', disponible: true }),
    desdeRegistro: (registro) => ({
      nombre: registro.nombre,
      descripcion: registro.descripcion ?? '',
      precio: registro.precio,
      stock_min: registro.stock_min,
      categoria_id: registro.categoria_id,
      disponible: registro.disponible
    }),
    validar: validarProducto,
    limpiar: limpiarProducto
  },
  categorias: {
    titulo: 'Categorías',
    singular: 'categoría',
    api: api.categorias,
    relaciones: [],
    columnas: [
      { clave: 'id', titulo: 'ID' },
      { clave: 'nombre', titulo: 'Nombre' },
      { clave: 'descripcion', titulo: 'Descripción' }
    ],
    campos: [
      { nombre: 'nombre', etiqueta: 'Nombre', tipo: 'text' },
      { nombre: 'descripcion', etiqueta: 'Descripción', tipo: 'textarea' }
    ],
    vacio: () => ({ nombre: '', descripcion: '' }),
    desdeRegistro: (registro) => ({ nombre: registro.nombre, descripcion: registro.descripcion ?? '' }),
    validar: validarCategoria,
    limpiar: limpiarCategoria
  },
  entradas: {
    titulo: 'Entradas',
    singular: 'entrada',
    api: api.entradas,
    relaciones: ['productos'],
    columnas: [
      { clave: 'id', titulo: 'ID' },
      { clave: 'producto_nombre', titulo: 'Producto' },
      { clave: 'cantidad', titulo: 'Cantidad' },
      { clave: 'factura', titulo: 'Factura' },
      { clave: 'stand', titulo: 'Stand' },
      { clave: 'ubicacion', titulo: 'Ubicación' },
      { clave: 'fecha', titulo: 'Fecha' }
    ],
    campos: [
      { nombre: 'entra_producto_id', etiqueta: 'Producto', tipo: 'select', origen: 'productos', texto: 'nombre', soloCrear: true },
      { nombre: 'entra_cantidad', etiqueta: 'Cantidad', tipo: 'number', step: '1' },
      { nombre: 'entra_factura', etiqueta: 'Factura', tipo: 'text' },
      { nombre: 'entra_stand', etiqueta: 'Stand', tipo: 'text' },
      { nombre: 'entra_ubicacion', etiqueta: 'Ubicación', tipo: 'text' }
    ],
    vacio: () => ({ entra_producto_id: '', entra_cantidad: '', entra_factura: '', entra_stand: '', entra_ubicacion: '' }),
    desdeRegistro: (registro) => ({
      entra_producto_id: registro.producto_id,
      entra_cantidad: registro.cantidad,
      entra_factura: registro.factura,
      entra_stand: registro.stand,
      entra_ubicacion: registro.ubicacion
    }),
    validar: validarEntrada,
    limpiar: limpiarEntrada
  }
};

const listaEntidades = Object.keys(entidades);

function formatear(valor, formato) {
  if (formato === 'moneda') {
    return Number(valor).toLocaleString('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0
    });
  }
  if (formato === 'sino') return valor ? 'Sí' : 'No';
  return valor ?? '—';
}
