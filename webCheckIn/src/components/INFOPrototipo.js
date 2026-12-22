import { ref } from 'vue'
import { useRouter } from 'vue-router'

export default function INFOPrototipo (context) {
  const router = useRouter()
  const showHide = ref(true)
  const abrirAbm = ref(false)
  const propiedades = ref({
    numero_registro: '0',
    accion: 'ninguna'
  })

  function respuestaAbm (valor) {
    abrirAbm.value = false
    if (valor !== false) {
      this.funcActualizarInforme()
    }
  }

  function accionAbm (accion, valor = '0') {
    propiedades.value = {
      numero_registro: valor,
      accion: accion
    }
    abrirAbm.value = true
  }

  function funcSalir (registro = '') {
    const enviar = {
      registro: registro
    }
    context.emit('respuesta', enviar)
    // showHide.value = false
    router.push('/')
  }

  function funcCssBackground (estado) {
    let respuesta = ''
    if (parseInt(estado.pageIndex) % 2) {
      respuesta += ' css-intercalado-grid'
    }
    return respuesta
  }

  return {
    showHide,
    abrirAbm,
    propiedades,
    respuestaAbm,
    accionAbm,
    funcSalir,
    funcCssBackground
  }
}
