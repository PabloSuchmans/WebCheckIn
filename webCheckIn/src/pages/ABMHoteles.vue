<template>
  <q-dialog
    ref="abmHoteles"
    v-model="showHide"
    persistent
    transition-show="scale"
    transition-hide="scale"
    @keydown.esc="funcSalir(salirCancel)">
    <q-card class="ancho-formulario-hoteles">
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
                    type="number"
                    filled
                    dense
                    v-model.number="propsPrototipo.datos.nro_hotel"
                    label="Numero de Hotel"
                    @keydown.enter="nextTick(() => refNombre.focus())"
                    :readonly="propsPrototipo.accion == 'consultar' || propsPrototipo.accion == 'eliminar'"/>
                  <q-input
                  class="q-pa-xs"
                    type="text"
                    filled
                    dense
                    v-model="propsPrototipo.datos.nombre"
                    label="Nombre Hotel"
                    ref="refNombre"
                    @keydown.enter="nextTick(() => refEmail.focus())"
                    :readonly="propsPrototipo.accion == 'consultar' || propsPrototipo.accion == 'eliminar'"/>
                  <q-input
                  class="q-pa-xs"
                    type="text"
                    filled
                    dense
                    v-model="propsPrototipo.datos.email"
                    label="email"
                    ref="refEmail"
                    :readonly="propsPrototipo.accion == 'consultar' || propsPrototipo.accion == 'eliminar'"/>
                  <q-checkbox
                  class="q-pa-xs"
                    size="sm"
                    label="Pedir Adjunto"
                    v-model="propsPrototipo.datos.pedir_adjuntos"
                    true-value="1"
                    false-value="0"
                    indeterminate-value="0"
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

export default {
  name: 'ABMHoteles',
  props: [
    'registro'
  ],
  setup (props, context) {
    const $q = useQuasar()
    const log = mostrarLog()
    const propsPrototipo = ref(new PropsPrototipoABM('Ninguna', 'Hotel', 'INFOHoteles', 'ABMHoteles', 'nro_hotel'))
    const abmPrototipo = ABMPrototipo(context, propsPrototipo, props.registro)
    const showHide = ref(true)
    const loading = ref(false)
    const refNombre = ref(null)
    const refEmail = ref(null)

    onMounted(() => {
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
        nro_hotel: '',
        nombre: '',
        email: '',
        pedir_adjuntos: '0'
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
      if (propsPrototipo.value.datos.nro_hotel === '' || propsPrototipo.value.datos.nro_hotel === undefined) {
        propsPrototipo.value.advertencias.push('Ingrese el Numero de Hotel.')
        guardar = false
      }
      if (propsPrototipo.value.datos.nombre === '' || propsPrototipo.value.datos.nombre === undefined) {
        propsPrototipo.value.advertencias.push('Ingrese el nombre de Hotel.')
        guardar = false
      }
      if (propsPrototipo.value.datos.email === undefined || propsPrototipo.value.datos.email === null) {
        propsPrototipo.value.advertencias.push('Ingrese el email del Localidad.')
        guardar = false
      }
      if (guardar) {
        abmPrototipo.funcGuardar()
      }
    }

    function funcAyuda () {
      $q.dialog({
        title: 'Hoteles',
        message: 'Ingrese o modifique los nombres de los Hoteles.<br />',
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
      refNombre,
      refEmail
    }
  }
}
</script>

<style lang="sass" scoped>
.ancho-formulario-hoteles
  width: 50%
</style>
