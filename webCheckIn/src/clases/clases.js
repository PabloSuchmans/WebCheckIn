export class PropsPrototipoABM {
  constructor (
    accion = 'Ninguna',
    tituloFormulario,
    nombreINFOPrototipo,
    nombreABMPrototipo,
    claveUnica,
    datos = {},
    advertencias = [],
    ingresarVolver = true,
    modificarVolver = true,
    cancelarVolver = true
  ) {
    this.accion = accion
    this.tituloFormulario = tituloFormulario
    this.nombreINFOPrototipo = nombreINFOPrototipo
    this.nombreABMPrototipo = nombreABMPrototipo
    this.claveUnica = claveUnica
    this.datos = datos
    this.advertencias = advertencias
    this.ingresarVolver = ingresarVolver
    this.modificarVolver = modificarVolver
    this.cancelarVolver = cancelarVolver
  }

// EJEMPLO
// accion: 'Ninguna',
// tituloFormulario: 'Firma',
// nombreINFOPrototipo: 'INFOFirmas',
// nombreABMPrototipo: 'ABMFirmas',
// clave_unica: 'nro_firma',
// datos: {},
// advertencias: [],
// ingresarVolver: true,
// modificarVolver: true,
// cancelarVolver: true
}

export class PropsPrototipoINFO {
  constructor (
    titulo = '',
    idTabla = '',
    pagination = { rowsPerPage: 50 },
    buscar = '',
    buscarEn = 'nombre',
    tipoBusqueda = 'parcial',
    sinDatos = 'No hay Datos para mostrar.',
    columnas = []
  ) {
    this.titulo = titulo
    this.idTabla = idTabla
    this.pagination = pagination
    this.buscar = buscar
    this.buscarEn = buscarEn
    this.tipoBusqueda = tipoBusqueda
    this.sinDatos = sinDatos
    this.columnas = columnas
  }

  // EJEMPLO
  // parametros: {
  //   titulo: 'Padrón de Firmas',
  //   idTabla: 'nro_firma',
  //   pagination: {
  //     rowsPerPage: 50
  //   },
  //   buscar: '',
  //   sinDatos: 'No hay Firmas para mostrar.',
  //   columnas: [
  //     { name: 'seleccionar', required: true, label: '', align: 'center', field: 'seleccionar', format: val => `${val}`, sortable: true, style: 'width: 5%' },
  //     { name: 'nombre', required: true, label: 'Nombre', align: 'left', field: 'nombre', format: val => `${val}`, sortable: true, style: 'width: 10%' },
  //     { name: 'actions', label: '', field: '', align: 'right', style: 'width: 85%' }
  //   ]
  // }
}
