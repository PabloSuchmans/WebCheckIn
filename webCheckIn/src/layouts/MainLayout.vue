<template>
  <div class="q-pa-md">
    <q-layout view="hHh lpR fFf">
      <q-header reveal elevated class="bg-primary text-white">
        <q-toolbar>
          <q-btn dense flat round icon="menu" @click="left = !left" />

          <q-toolbar-title class="css-encabezado">
            {{$store.state.modWeb.nombreCuentaActiva !== undefined ? $store.state.modWeb.nombreCuentaActiva : 'Empresa sin Asignar' }}
          </q-toolbar-title>
        </q-toolbar>
      </q-header>

      <q-drawer v-model="left" side="left" overlay behavior="mobile" :width="300" elevated>
        <q-list>
          <q-item-label
            header
            class="bg-grey-9 text-white"
          > Opciones Menú
          </q-item-label>

          <q-item clickable v-for="link in opcionesMenu" :key="link.title" :to="link.to">
            <q-item-section avatar>
              <q-icon :name="link.icon" />
            </q-item-section>
            <q-item-section>
              {{ link.title }}
            </q-item-section>
           </q-item>

        </q-list>
      </q-drawer>

      <q-page-container style="padding-top: 5px;">
        <router-view />
      </q-page-container>

      <q-footer reveal elevated class="bg-grey-8 text-white">
        <q-toolbar>
          <q-toolbar-title class="css-encabezado">
            <div class="row justify-between items-center">
              <div class="col-xs-12 col-sm-2 text-center">
                <q-avatar>
                  <img src="~assets/icono.png">
                </q-avatar>
                <span class="css-pie-pagina"> Gestión Interna <span> Web Check In</span></span>
              </div>
              <div class="col-xs-12 col-sm-2 text-center">
                <span class="text-white" style="font-size: 0.8rem;">{{$store.state.modWeb.version}}</span>
              </div>
              <div class="col-xs-12 col-sm-1 text-right">
                <q-img
                  src="~assets/logo-creadores-de-soft.png"
                  alt="Logo de Creadores de Soft"
                  justify-right
                  style="height: 100%">
                </q-img>
              </div>
            </div>
          </q-toolbar-title>
        </q-toolbar>
      </q-footer>

    </q-layout>
  </div>
</template>

<script>

import { defineComponent, onMounted, ref } from 'vue'

export default defineComponent({
  name: 'MainLayout',

  setup () {
    const left = ref(false)
    const opcionesMenu = ref([])
    const faltanteInfo = ref([])

    onMounted(() => {
      funcCargarOpcionesMenu()
    })

    function funcCargarOpcionesMenu () {
      opcionesMenu.value.push(
        {
          title: 'Hoteles',
          caption: 'INFO',
          icon: 'apartment',
          link: '#',
          to: '/INFOHoteles'
        },
        {
          title: 'Clasificaciones',
          caption: 'INFO',
          icon: 'category',
          link: '#',
          to: '/INFOClasificaciones'
        },
        {
          title: 'Tipos Datos',
          caption: 'INFO',
          icon: 'settings',
          link: '#',
          to: '/INFOTiposDatos'
        },
        {
          title: 'Claves Valores por Hotel',
          caption: 'INFO',
          icon: 'style',
          link: '#',
          to: '/INFOClavesValores'
        },
        {
          title: 'Salir',
          caption: 'Salir',
          icon: 'exit_to_app',
          link: '#',
          to: '/login'
        })
    }

    return {
      left,
      opcionesMenu,
      faltanteInfo
    }
  }
})
</script>

<style lang="sass" scoped>
header
  background-color: #021e26 !important

.css-encabezado
  color: #fff
  font-family: Roboto
  font-weight: lighter
  margin-top: 5px
  margin-bottom: 5px

footer
  background-color: #021e26 !important

.css-pie-pagina
  color: #fff
  font-family:'Arial Helvetica' sans-serif
  font-weight: 'Arial Narrow Bold' sans-serif
  margin-top: 5px
  margin-bottom: 5px

.css-pie-pagina span
  color: #FF7515

@media screen and (max-width: 980px)
  footer
    display: none
</style>
