<template>
  <q-dialog
    v-model="showHide"
    persistent
    :ref="parametros.nombreDialog"
    transition-show="scale"
    transition-hide="scale"
    @keydown.esc="funcSalir()">

    <div class="q-pa-xs q-pa-sm ancho-info-hoteles">
      <q-table
        class="my-sticky-header-table-hoteles"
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
            <q-td key="nroHotel" :props="props">
              <strong>{{props.row.nro_hotel}}</strong>
            </q-td>
            <q-td key="nombre" :props="props">
              <strong>{{props.row.nombre}}</strong>
            </q-td>
            <q-td key="email" :props="props">
              {{props.row.email}}
            </q-td>
            <q-td key="pedirAdjuntos" :props="props">
              {{props.row.pedir_adjuntos === '1' ? 'SI' : 'NO'}}
            </q-td>
            <q-td key="actions" :props="props" >
              <q-btn dense round flat class="icono-editar" @click="accionAbm('modificar', props.row.nro_hotel)" icon="edit"></q-btn>
              <q-btn dense round flat class="icono-eliminar" @click="accionAbm('eliminar', props.row.nro_hotel)" icon="delete"></q-btn>
            </q-td>
          </q-tr>
        </template>

        <template v-slot:top>
          <!-- NOMBRE FORMULARIO -->
          <div class="q-pa-xs css-titulo-abm">{{parametros.titulo}}</div>
          <q-space />
          <q-btn icon="close" flat round dense @click="funcSalir()" />

          <!-- Filtro para busqueda -->
          <div class="row full-width items-center">
            <div class="col-xs-6 col-sm-6">
              <q-input borderless autofocus filled dense v-model="parametros.buscar" placeholder="Buscar" @keydown.enter="funcActualizarInforme()">
                <template v-slot:append>
                  <q-icon name="search" class="icono-buscar" @click="funcActualizarInforme()"/>
                </template>
              </q-input>
            </div>
            <div class="col-xs-6 col-sm-4 text-center">
              <q-btn class="icono-ingresar" no-caps @click="accionAbm('ingresar')" icon="control_point" label="Ingresar"></q-btn>
            </div>
          </div>
        </template>
      </q-table>
      <div v-if="abrirAbm">
        <ABMHoteles :registro="propiedades" @volver="respuestaAbm($event)"></ABMHoteles>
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
import ABMHoteles from '../pages/ABMHoteles.vue'

export default {
  name: 'INFOHoteles',
  components: {
    ABMHoteles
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
    // const infoPrototipo = INFOPrototipo(context)
    const parametros = ref(new PropsPrototipoINFO('Padrón de Hoteles', 'nro_hotel'))
    parametros.value.columnas = [
      { name: 'seleccionar', required: true, label: '', align: 'center', field: 'seleccionar', format: val => `${val}`, sortable: true, style: 'width: 5%' },
      { name: 'nroHotel', required: true, label: 'Nro Hotel', align: 'left', field: 'nro_hotel', format: val => `${val}`, sortable: true },
      { name: 'nombre', required: true, label: 'Nombre', align: 'left', field: 'nombre', format: val => `${val}`, sortable: true },
      { name: 'email', required: true, label: 'Email Hotel', align: 'left', field: 'email', format: val => `${val}`, sortable: true },
      { name: 'pedirAdjuntos', required: true, label: 'Pedir Adjunto', align: 'center', field: 'pedir_adjuntos', format: val => `${val}`, sortable: true },
      { name: 'actions', label: '', field: '', align: 'right', style: 'width: 5%' }
    ]
    const datos = ref([])
    const accion = ref('Ninguna')

    onMounted(() => {
      parametros.value.buscar = props.buscar.toString()
      // infoPrototipo.showHide.value = props.mostrarInfo
      // if (!infoPrototipo.showHide.value) {
      // if (parametros.value.buscar !== '') {
      funcActualizarInforme()
      // }
    })

    function funcActualizarInforme () {
      $q.loading.show({
        message: 'Buscando Hoteles...',
        boxClass: 'bg-grey-2 text-grey-9',
        spinnerColor: 'primary'
      })
      const enviar = {
        busqueda: {
          buscarEn: ['nombre'],
          textoABuscar: parametros.value.buscar,
          tipoBusqueda1: 'parcial'
        }
      }
      ejecutar.funcEjecutar('INFOHoteles', enviar)
        .then(res => {
          datos.value = res.datos
          $q.loading.hide()
        })
        .catch(() => {
          $q.loading.hide()
        })
    }

    return {
      ...INFOPrototipo(context),
      // infoPrototipo,
      funcActualizarInforme,
      parametros,
      datos,
      accion
    }
  }
}
</script>

<style lang="sass">
.my-sticky-header-table-hoteles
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

.ancho-info-hoteles
  min-width: 80%

@media screen and (max-width: 400px)
  .ancho-info-hoteles
      min-width: 350px
      min-height: 600px
</style>
