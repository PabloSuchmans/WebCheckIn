<template>
  <q-dialog
    ref="abmClavesValores"
    v-model="showHide"
    persistent
    transition-show="scale"
    transition-hide="scale"
    @keydown.esc="funcSalir(salirCancel)">
    <q-card class="ancho-formulario-claves-valores">
      <div class="q-gutter-md items-center ">
        <q-form @submit="$event.preventDefault()">
          <q-card class="my-card">
            <q-card-section class="row items-center q-pb-none">
              <!-- NOMBRE FORMULARIO -->
              <div class="q-pa-xs css-titulo-abm">{{propsPrototipo.tituloFormulario}}</div>
                <q-space />
                <q-btn icon="close" flat round dense @click="funcSalir(salirCancel)" />
            </q-card-section>
            <q-card-section>
              <!-- AYUDA -->
              <div class="row">
                <q-btn class="col-xs-2 offset-xs-10" flat color="primary" @click="funcAyuda()">ayuda</q-btn>
              </div>
              <!-- ITEMS -->
              <div class="q-pa-xs row full-width">
                <div class="col">
                  <q-input
                    class="q-pa-xs"
                    autofocus
                    type="text"
                    filled
                    dense
                    v-model="propsPrototipo.datos.clave"
                    label="Clave"
                    ref="refClave"
                    :readonly="propsPrototipo.accion == 'consultar' || propsPrototipo.accion == 'eliminar'"/>
                  <q-input
                    class="q-pa-xs"
                    type="text"
                    filled
                    dense
                    v-model="propsPrototipo.datos.etiqueta"
                    label="Etiqueta a mostrar"
                    ref="refEtiqueta"
                    :readonly="propsPrototipo.accion == 'consultar' || propsPrototipo.accion == 'eliminar'"/>
                  <q-select
                    class="q-pa-xs"
                    label="Clasificación"
                    v-model="propsPrototipo.datos.nro_clasificacion"
                    :options="clasificacion"
                    emit-value
                    map-options/>
                  <q-select
                    class="q-pa-xs"
                    label="Tipo de Dato"
                    v-model="propsPrototipo.datos.nro_tipo_dato"
                    :options="tiposDatos"
                    emit-value
                    map-options />
                  <q-input
                    class="q-pa-xs"
                    type="text"
                    filled
                    dense
                    v-model="propsPrototipo.datos.valor"
                    label="Valor"
                    ref="refValor"
                    :readonly="propsPrototipo.accion == 'consultar' || propsPrototipo.accion == 'eliminar'"/>
                  <q-input
                    class="q-pa-xs"
                    type="text"
                    filled
                    dense
                    v-model="propsPrototipo.datos.nro_orden"
                    label="Orden"
                    ref="refOrden"
                    :readonly="propsPrototipo.accion == 'consultar' || propsPrototipo.accion == 'eliminar'"/>
                </div>
              </div>

              <!-- ADVERTENCIAS -->
              <q-card class="q-mt-sm bg-red-4">
                <div class="row">
                  <div class="q-pa-xs col-xs-12" v-for="item in propsPrototipo.advertencias" :key="item">
                    {{item}}
                  </div>
                </div>
              </q-card>

              <!-- BOTONES -->
              <div class="row q-pa-md q-gutter-sm justify-center" >
                <q-btn type="button" :loading="loading" color="secondary" glossy @click="funcValidarDatos()" v-if="propsPrototipo.accion !== 'consultar'">
                  {{propsPrototipo.accion}}
                  <template v-slot:loading>
                    <q-spinner-hourglass class="on-center" />
                  </template>
                </q-btn>
                <q-btn color="deep-orange" glossy label="Cancelar" @click="funcSalir(salirCancel)" v-close-popup/>
              </div>
            </q-card-section>
          </q-card>
        </q-form>
      </div>
    </q-card>
  </q-dialog>
</template>

<script>
import { PropsPrototipoABM } from '../clases/clases.js'
import mostrarLog from '../components/consoleLog.js'
import ABMPrototipo from '../components/ABMPrototipo.js'
import { onMounted, ref, nextTick } from 'vue'
import { useQuasar } from 'quasar'
import pedirDatos from 'src/components/pedirDatos'
import { useStore } from 'vuex'

export default {
  name: 'ABMClavesValores',
  props: [
    'registro'
  ],
  setup (props, context) {
    const $q = useQuasar()
    const log = mostrarLog()
    const ejecutar = pedirDatos()
    const store = useStore()
    const propsPrototipo = ref(new PropsPrototipoABM('Ninguna', 'Claves Valores', 'INFOClavesValores', 'ABMClavesValores', 'nro_clave_valor'))
    const abmPrototipo = ABMPrototipo(context, propsPrototipo, props.registro)
    const showHide = ref(true)
    const loading = ref(false)
    const clasificacion = ref([])
    const tiposDatos = ref([])
    const refNombre = ref(null)

    onMounted(() => {
      funcTraerClasificacion()
      funcTraerTiposDatos()
      funcInicializarDatosAlta()
      if (propsPrototipo.value.accion !== 'ingresar') {
        abmPrototipo.funcConsultarRegistro()
      } else {
        funcInicializarDatosAlta()
      }
    })

    function funcInicializarDatosAlta () {
      // Inicializar Datos predeterminados al dar un Alta.
      propsPrototipo.value.accion = props.registro.accion !== undefined ? props.registro.accion : 'Ninguna'
      propsPrototipo.value.datos = {
        nombre: ''
      }
    }

    function funcAdaptarRegistro () {
      log.log('AdaptarRegistro')
      // Adaptar los datos antes de mostrar en la modificaciones, por ejemplo fechas en el calendario.
    }

    function funcValidarDatos () {
      // Validar datos ingresados antes de guardar.
      propsPrototipo.value.advertencias = []
      let guardar = true
      if (propsPrototipo.value.datos.clave === '' || propsPrototipo.value.datos.clave === undefined) {
        propsPrototipo.value.advertencias.push('Ingrese el valor de la clave.')
        guardar = false
      }
      if (propsPrototipo.value.datos.nro_tipo_dato === '' || propsPrototipo.value.datos.nro_tipo_dato === undefined) {
        propsPrototipo.value.advertencias.push('Falta el tipo de dato.')
        guardar = false
      }
      if (propsPrototipo.value.datos.nro_orden === '' || propsPrototipo.value.datos.nro_orden === undefined) {
        propsPrototipo.value.advertencias.push('Ingrese el Numero de orden.')
        guardar = false
      }
      propsPrototipo.value.datos.codigo = store.state.modWeb.nroHotel
      propsPrototipo.value.datos.nro_hotel = store.state.modWeb.nroHotel

      if (guardar) {
        abmPrototipo.funcGuardar()
      }
    }

    function funcTraerClasificacion () {
      ejecutar.funcEjecutar('INFOClasificaciones')
        .then(res => {
          if (res.datos !== undefined || res.datos !== null) {
            res.datos.forEach(element => {
              clasificacion.value.push(
                {
                  label: element.nombre,
                  value: element.nro_clasificacion
                }
              )
            })
          }
        })
    }

    function funcTraerTiposDatos () {
      ejecutar.funcEjecutar('INFOTiposDatos')
        .then(res => {
          if (res.datos !== undefined || res.datos !== null) {
            res.datos.forEach(element => {
              tiposDatos.value.push(
                {
                  label: element.nombre,
                  value: element.nro_tipo_dato
                }
              )
            })
          }
        })
    }

    function funcAyuda () {
      $q.dialog({
        title: 'Claves Valores',
        message: 'Ingrese Claves Valores.<br />',
        html: true
      })
    }

    return {
      nextTick,
      ...abmPrototipo,
      funcInicializarDatosAlta,
      funcAdaptarRegistro,
      funcValidarDatos,
      funcAyuda,
      propsPrototipo,
      showHide,
      loading,
      clasificacion,
      tiposDatos,
      refNombre
    }
  }
}
</script>

<style lang="sass" scoped>
.ancho-formulario-claves-valores
  width: 80%
</style>
