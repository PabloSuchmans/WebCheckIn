export function autenticar (state, valor) {
  state.cadenaConexion = valor.cadenaAutenticacion
  state.isAuthenticated = valor.estaAutenticado
  if (valor.conexiones !== undefined) {
    state.arrayConexiones = valor.conexiones
  }
  state.nombreCuentaActiva = valor.nombreCuenta
}

export function numeroCuenta (state, valor) {
  state.nroCuentaActiva = valor.nroCuenta
}

export function nroHotel (state, valor) {
  state.nroHotel = valor.nroHotel
}

export function imagenLogo (state, valor) {
  state.imagenLogo = valor.imagenLogo
}
