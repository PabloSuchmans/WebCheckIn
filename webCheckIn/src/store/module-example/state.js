export default function () {
  const PRODUCCION = 'prod'
  const TEST = 'test'
  return {
    usuario: '',
    isAuthenticated: false,
    cadenaConexion: '',
    arrayConexiones: [],
    nombreCuentaActiva: '',
    nroCuentaActiva: '',
    faltanteInfo: [],
    nroHotel: '',
    imagenLogo: '',
    emailAuth: {
      user: 'reservas@creadoresdesoft.com.ar',
      pass: 'Dropbox2018'
    },
    version: 'WCI 20260128.0',
    TEST,
    PRODUCCION,
    MODO_LICENCIA: PRODUCCION // ejemplo 'test/'  tiene que ir con la barra al final.
  }
}
