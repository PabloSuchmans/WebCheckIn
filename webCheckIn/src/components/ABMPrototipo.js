import { ref } from 'vue'
import { useQuasar } from 'quasar'
import pedirDatos from '../components/pedirDatos.js'

export default function ABMPrototipo (context, propsPrototipo, registro) {
  const $q = useQuasar()
  const ejecutar = pedirDatos()
  const data = ref([])
  const salirOk = ref(true)
  const salirCancel = ref(false)

  function funcConsultarRegistro () {
    return new Promise((resolve, reject) => {
      $q.loading.show()
      const enviar = {
        accion: 'consultar',
        numero_registro: registro.numero_registro,
        clave_unica: propsPrototipo.value.claveUnica
      }
      ejecutar.funcEjecutar(propsPrototipo.value.nombreINFOPrototipo, enviar)
        .then(res => {
          propsPrototipo.value.datos = res.datos[0]
          $q.loading.hide()
          resolve()
        })
        .catch(() => {
          $q.loading.hide()
          reject()
        })
    })
  }

  function funcGuardar () {
    // propsPrototipo.value.advertencias = []
    $q.loading.show()
    const enviar = {
      accion: propsPrototipo.value.accion,
      numero_registro: registro.numero_registro,
      clave_unica: propsPrototipo.value.claveUnica,
      datos: propsPrototipo.value.datos
    }
    if (propsPrototipo.value.nro_cuenta !== '') {
      enviar.nro_cuenta = propsPrototipo.value.nro_cuenta
    }
    ejecutar.funcEjecutar(propsPrototipo.value.nombreABMPrototipo, enviar, propsPrototipo.value.urlDestino)
      .then(res => {
        $q.loading.hide()
        let respuesta = ''
        if ((res.resultado !== undefined) && (res.resultado === 'Aceptar')) {
          if (propsPrototipo.value.accion === 'ingresar') {
            if (propsPrototipo.value.ingresarVolver) {
              funcSalir(propsPrototipo.value.datos)
            } else {
              propsPrototipo.value.datos = {}
              respuesta = 'Se guardaron correctamente los datos. Ingrese otro Items'
            }
          } else if (propsPrototipo.value.accion === 'eliminar') {
            funcSalir(propsPrototipo.value.datos)
            respuesta = 'Se eliminó correctamente el registro.'
          } else {
            if (propsPrototipo.value.modificarVolver) {
              funcSalir(propsPrototipo.value.datos)
            } else {
              funcConsultarRegistro()
            }
            respuesta = 'Se modificaron correctamente los datos.'
          }
          $q.notify({
            color: 'green-10',
            textColor: 'white',
            icon: 'thumb_up',
            timeout: 1000,
            message: respuesta
          })
        } else {
          $q.notify({
            color: 'red-10',
            textColor: 'white',
            icon: 'thumb_down',
            message: 'Error al Guardar: ' + res.mensaje
          })
        }
      })
      .catch(() => {
        $q.loading.hide()
        // consoleErr(error)
      })
  }

  function funcSalir (valor) {
    context.emit('volver', valor)
  }

  return {
    funcConsultarRegistro,
    funcGuardar,
    funcSalir,
    ejecutar,
    data,
    salirOk,
    salirCancel
  }
}
