function inventario() {
  return {
    entidades,
    listaEntidades,
    formatear,
    actual: 'productos',
    registros: [],
    relacionadas: {},
    cargando: false,
    error: '',
    formVisible: false,
    editandoId: null,
    form: {},
    errores: {},
    toast: null,

    get entidad() {
      return this.entidades[this.actual];
    },

    avisar(texto, esError = false) {
      this.toast = { texto, esError };
      setTimeout(() => (this.toast = null), 3000);
    },

    cambiarVista(clave) {
      this.actual = clave;
      this.cargar();
    },

    async cargar() {
      this.cargando = true;
      this.error = '';
      try {
        this.registros = await this.entidad.api.listar();
        for (const relacion of this.entidad.relaciones) {
          this.relacionadas[relacion] = await this.entidades[relacion].api.listar();
        }
      } catch (e) {
        this.registros = [];
        this.error = e.message;
      } finally {
        this.cargando = false;
      }
    },

    abrirNuevo() {
      this.editandoId = null;
      this.form = this.entidad.vacio();
      this.errores = {};
      this.formVisible = true;
    },

    abrirEditar(registro) {
      this.editandoId = registro.id;
      this.form = this.entidad.desdeRegistro(registro);
      this.errores = {};
      this.formVisible = true;
    },

    async guardar() {
      const resultado = this.entidad.validar(this.form);
      this.errores = resultado.errores;
      if (!resultado.valido) return;

      const datos = this.entidad.limpiar(this.form);
      const creando = this.editandoId === null;
      try {
        if (creando) {
          await this.entidad.api.crear(datos);
        } else {
          await this.entidad.api.actualizar(this.editandoId, datos);
        }
        this.formVisible = false;
        this.avisar(creando ? 'Registro creado' : 'Registro actualizado');
        await this.cargar();
      } catch (e) {
        this.avisar(e.message, true);
      }
    },

    async eliminar(registro) {
      if (!confirm(`¿Eliminar ${this.entidad.singular} #${registro.id}?`)) return;
      try {
        await this.entidad.api.eliminar(registro.id);
        this.avisar('Registro eliminado');
        await this.cargar();
      } catch (e) {
        this.avisar(e.message, true);
      }
    }
  };
}
