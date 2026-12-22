import { ref } from 'vue'
import { useStore } from 'vuex'
import mostrarLog from '../components/consoleLog.js'

export default function pedirDatos () {
  const $store = useStore()
  const data = ref([])
  const log = mostrarLog()

  function funcEjecutar (consulta, parametros = '', urlDestino = '') {
    if (urlDestino === '') {
      urlDestino = $store.getters['modWeb/urlWs'] + consulta + '.php'
    }
    log.log('urlDestino', urlDestino)
    log.log('parametros', JSON.stringify(parametros))
    return fetch(urlDestino,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(parametros)
      })
      .then(res => res.json())
      .then(res => {
        const respuesta = res
        respuesta.accesoDenegado = false
        respuesta.validarUsuario = false
        respuesta.fueraHorario = false
        log.log('respuesta', respuesta)
        if ('clase_error' in res) {
          if (res.clase_error === 'TAuthentication') {
            respuesta.accesoDenegado = true
          } else if (res.clase_error === 'ETimeOut') {
            respuesta.mensaje_error = res.mensaje_error
          } else if (res.clase_error === 'TLoginNeeded') {
            respuesta.validarUsuario = true
          } else if (res.clase_error === 'TAppTimeOut') {
            respuesta.fueraHorario = true
          }
        }
        return respuesta
      })
      .catch(err => log.err('error fetch:', err))
  }

  return {
    data,
    funcEjecutar
  }
}
