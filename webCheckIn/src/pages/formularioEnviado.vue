<template>
  <div class="fondo-pantalla">
    <div class="row justify-center" >
      <q-card class="col-xs-12 col-sm-12 col-md-6 col-lg-6 q-pa-md q-ma-sm text-center">
        <q-img
          :src="imagenLogo"
          style="width: 300px"
        >
        </q-img>
        <h5 class="q-px-md">Su Formulario se ha enviado con éxito al Hotel.</h5>
        <p class="q-px-md text-subtitle2 text-grey">Si envió algún casillero incompleto puede acceder nuevamente al formulario desde el mail para completar los datos y reenviarlos nuevamente.</p>
      </q-card>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useStore } from 'vuex'

export default {
  setup () {
    const store = useStore()
    const imagenLogo = ref('')

    onMounted(() => {
      imagenLogo.value = store.state.modWeb.imagenLogo
    })
    return {
      imagenLogo
    }
  }
}
</script>

<style lang="sass" scoped>
.fondo-pantalla
  height: 100%
  background: linear-gradient(90deg, rgba(2,0,36,1) 0%, rgba(255,223,238,0.5970763305322129) 51%, rgba(2,0,36,1) 100%)
  background-position: center center
  background-repeat: no-repeat
  background-size: cover
  background-attachment: fixed

</style>
