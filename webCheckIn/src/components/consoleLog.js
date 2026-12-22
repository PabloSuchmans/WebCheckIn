import { Cookies } from 'quasar'

export default function mostrarLog () {
  function log (data, data2) {
    if (Cookies.get('webCheckIn-habilitarLog')) {
      console.log(data, data2)
    }
  }

  function err (data, data2) {
    if (Cookies.get('webCheckIn-habilitarLog')) {
      console.error('Error: ', data, data2)
    }
  }

  return {
    log,
    err
  }
}
