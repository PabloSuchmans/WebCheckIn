<template>
  <q-dialog
    v-model="showHide"
    persistent
    :ref="parametros.nombreDialog"
    transition-show="scale"
    transition-hide="scale"
    @keydown.esc="funcSalir()">

    <div class="q-pa-xs q-pa-sm ancho-info-claves-valores">
      <q-table
        class="my-sticky-header-table-claves-valores"
        :rows="datos"
        :columns="parametros.columnas"
        :row-key="parametros.idTabla"
        loading-label='Procesando'
        :no-data-label="parametros.sinDatos"
        dense
        :rows-per-page-options="[0]"
        virtual-scroll
        v-model:pagination.sync="parametros.pagination"
      >

        <template v-slot:body="props">
          <q-tr :props="props" :class="funcCssBackground(props)" @dblclick="funcSalir(props.row)">
            <q-td key="seleccionar" :props="props">
              <q-btn dense round flat class="icono-seleccionar" @click="funcSalir(props.row)" icon="crop_square"></q-btn>
            </q-td>
            <q-td key="clave" :props="props">
              <strong>{{props.row.clave}}</strong>
            </q-td>
            <q-td key="etiqueta" :props="props">
              <strong>{{props.row.etiqueta}}</strong>
            </q-td>
            <q-td key="valor" :props="props">
              <strong>{{props.row.valor}}</strong>
            </q-td>
            <q-td key="orden" :props="props">
              <strong>{{props.row.nro_orden}}</strong>
            </q-td>
            <q-td key="actions" :props="props" >
              <q-btn dense round flat class="icono-editar" @click="accionAbm('modificar', props.row.nro_clave_valor)" icon="edit"></q-btn>
              <q-btn dense round flat class="icono-eliminar" @click="accionAbm('eliminar', props.row.nro_clave_valor)" icon="delete"></q-btn>
            </q-td>
          </q-tr>
        </template>

        <template v-slot:top>
          <!-- NOMBRE FORMULARIO -->
          <div class="q-pa-xs css-titulo-abm">{{parametros.titulo}}</div>
          <q-space />
          <q-btn icon="close" flat round dense @click="funcSalir()" />

          <div class="row full-width items-center">
            <!-- ELEGIR HOTEL -->
            <div class="q-mt-sm col-xs-3">
              <q-select
                label="Hoteles"
                v-model="nroHotel"
                :options="hoteles"
                prefix="Hotel:"
                emit-value
                map-options
                @update:model-value="funcActualizarInforme()"
              />
            </div>
            <div class="col-xs-4 text-center">
              <q-btn class="icono-ingresar" no-caps @click="accionAbm('ingresar')" icon="control_point" label="Ingresar"></q-btn>
            </div>
          </div>
        </template>
      </q-table>
      <div v-if="abrirAbm">
        <ABMClavesValores :registro="propiedades" @volver="respuestaAbm($event)"/>
      </div>
    </div>
  </q-dialog>
</template>

<script>
import { PropsPrototipoINFO } from '../clases/clases.js'
import { ref, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import INFOPrototipo from '../components/INFOPrototipo.js'
import pedirDatos from '../components/pedirDatos.js'
import ABMClavesValores from '../pages/ABMClavesValores.vue'
import { useStore } from 'vuex'
import mostrarLog from 'src/components/consoleLog'

export default {
  name: 'INFOClavesValores',
  components: {
    ABMClavesValores
  },
  props: {
    buscar: {
      type: String,
      default: ''
    }
  },
  setup (props, context) {
    // Modelo Local
    const $q = useQuasar()
    const ejecutar = pedirDatos()
    const parametros = ref(new PropsPrototipoINFO('Padrón de Claves/Valores', 'nro_clave_valor'))
    parametros.value.columnas = [
      { name: 'seleccionar', required: true, label: '', align: 'center', field: 'seleccionar', format: val => `${val}`, sortable: true, style: 'width: 5%' },
      { name: 'clave', required: true, label: 'Clave', align: 'left', field: 'nombre', format: val => `${val}`, sortable: true, style: 'width: 5%' },
      { name: 'etiqueta', required: true, label: 'Etiqueta', align: 'left', field: 'etiqueta', format: val => `${val}`, sortable: true, style: 'width: 25%' },
      { name: 'valor', required: true, label: 'Valor', align: 'left', field: 'valor', format: val => `${val}`, sortable: true, style: 'width: 125px; max-width: 125px; white-space: nowrap; text-overflow: ellipsis; overflow: hidden;' },
      { name: 'orden', required: true, label: 'Orden', align: 'left', field: 'nro_orden', format: val => `${val}`, sortable: true, style: 'width: 5%' },
      { name: 'actions', label: '', field: '', align: 'right', style: 'width: 5%' }
    ]
    const datos = ref([])
    const accion = ref('Ninguna')
    const store = useStore()
    const log = mostrarLog()
    const hoteles = ref([])
    const nroHotel = ref('')

    onMounted(() => {
      funcTraerHoteles()
      nroHotel.value = store.state.modWeb.nroHotel
      parametros.value.buscar = props.buscar.toString()
      // infoPrototipo.showHide.value = props.mostrarInfo
      // if (!infoPrototipo.showHide.value) {
      // if (parametros.value.buscar !== '') {
      funcActualizarInforme()
      // }
    })

    function funcActualizarInforme () {
      $q.loading.show({
        message: 'Buscando Claves Valores...',
        boxClass: 'bg-grey-2 text-grey-9',
        spinnerColor: 'primary'
      })
      store.commit('modWeb/nroHotel', { nroHotel: nroHotel.value })
      const enviar = {
        nro_hotel: nroHotel.value
      }
      ejecutar.funcEjecutar('INFOClavesValores', enviar)
        .then(res => {
          datos.value = res.datos
        })
        .catch((err) => {
          log.err('Error en INFOClavesValores: ', err)
        })
        .finally(() => {
          $q.loading.hide()
        })
    }

    function funcTraerHoteles () {
      ejecutar.funcEjecutar('INFOHoteles')
        .then(res => {
          res.datos.forEach(element => {
            hoteles.value.push(
              {
                label: element.nombre,
                value: element.nro_hotel
              }
            )
          })
          // this.hoteles = res.datos
        })
        .catch((err) => {
          log.err('Error INFOHoteles: ', err)
        })
    }

    return {
      ...INFOPrototipo(context),
      // infoPrototipo,
      funcActualizarInforme,
      parametros,
      datos,
      accion,
      nroHotel,
      hoteles
    }
  }
}
</script>

<style lang="sass">
.my-sticky-header-table-claves-valores
  /* height or max-height is important */
  height: 80vh

  .q-table__top,
  .q-table__bottom,
  thead tr:first-child th
    /* bg color is important for th; just specify one */
    background-color: #fff

  thead tr th
    position: sticky
    z-index: 1
  thead tr:first-child th
    top: 0

  /* this is when the loading indicator appears */
  &.q-table--loading thead tr:last-child th
    /* height of all previous header rows */
    top: 48px

.ancho-info-claves-valores
  min-width: 90%

@media screen and (max-width: 400px)
  .ancho-info-claves-valores
      min-width: 350px
      min-height: 600px
</style>
