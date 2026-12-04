class ApiError extends Error {
  constructor(mensaje, status) {
    super(mensaje);
    this.status = status;
  }
}

const MENSAJES = {
  400: 'Solicitud incorrecta: revise los datos enviados.',
  404: 'El registro no existe.',
  422: 'Los datos no son válidos.',
  500: 'Error del servidor. Si intenta eliminar, el registro puede tener datos relacionados.'
};

async function peticion(ruta, { method = 'GET', body } = {}) {
  let resp;
  try {
    resp = await fetch(API_URL + ruta, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined
    });
  } catch {
    throw new ApiError(
      `Sin respuesta del backend (${API_URL}). Verifique que esté en ejecución; si intentaba eliminar, el registro puede tener datos relacionados.`,
      0
    );
  }

  let datos = null;
  try {
    datos = await resp.json();
  } catch {
    datos = null;
  }

  if (!resp.ok) {
    throw new ApiError(
      datos?.mensaje || datos?.descripcion || MENSAJES[resp.status] || `Error ${resp.status}`,
      resp.status
    );
  }

  return datos;
}

function recurso(base) {
  return {
    listar: () => peticion(base),
    obtener: (id) => peticion(`${base}/${id}`),
    crear: (datos) => peticion(base, { method: 'POST', body: datos }),
    actualizar: (id, datos) => peticion(`${base}/${id}`, { method: 'PUT', body: datos }),
    eliminar: (id) => peticion(`${base}/${id}`, { method: 'DELETE' })
  };
}

const api = {
  categorias: recurso('/categorias'),
  productos: recurso('/products'),
  entradas: recurso('/entradas')
};
