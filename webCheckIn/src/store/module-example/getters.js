export function urlWs (state) {
  if (state.MODO_LICENCIA === 'test') {
    return 'https://test.creadoresdesoft.com.ar/hoteleria/webCheckIn/webcheckin_srv/'
  } else {
    return 'https://cdshoteles.creadoresdesoft.com.ar/hoteleria/webCheckIn/webcheckin_srv/'
  }
}
