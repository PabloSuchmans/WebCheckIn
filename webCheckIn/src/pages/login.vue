<template>
  <q-layout class="justify-center fondo-pantalla">
    <q-page-container class="text-center" >
      <div class="q-pa-sm row justify-center">
        <q-card class="my-card col-xs-10 col-sm-5 col-md-4 col-lg-3 bg-login">

          <q-card-section class="form-header">
            <!-- <img src="~/assets/logo-creadores-de-soft.png" alt="Logo de Creadores de Soft"> -->
            <img src="~/assets/icono.png" alt="Logo de Linea Ticket" style="height: 150px; width: auto;">
            <h4>Gestión <span> Web CheckIn</span></h4>
            <h5>Login</h5>
          </q-card-section>

          <q-form @submit.prevent="funcOk()">
            <div class="q-pa-xs">
              <div class="q-gutter-xs">
                <q-input
                  v-model="password"
                  label="Password"
                  lazy-rules
                  type="password"
                  clearable
                  :rules="[ val => val && val.length > 0 || 'Ingrese password']"
                />
              </div>
            </div>

            <div class="row justify-center">
              <div class="mensaje">{{mensaje}}</div>
            </div>

            <div class="q-pa-xs text-center">
              <q-btn type="submit" class="css-boton" label="Ingresar" />
            </div>
          </q-form>
        </q-card>
      </div>
    </q-page-container>
  </q-layout>
</template>

<script>
import { ref, onMounted } from 'vue'
import { Cookies } from 'quasar'
import { useStore } from 'vuex'
import { useRouter, useRoute } from 'vue-router'
import mostrarLog from '../components/consoleLog'
import pedirDatos from '../components/pedirDatos'

export default {
  name: 'login',
  setup () {
    const ejecutar = pedirDatos()
    const log = mostrarLog()
    const store = useStore()
    const router = useRouter()
    const route = useRoute()
    const usuario = ref('')
    const password = ref('')
    const cuentas = ref([])
    const mensaje = ref('')

    onMounted(() => {
      if (Cookies.get('webCheckIn-version') !== store.state.modWeb.version) {
        Cookies.set('webCheckIn-version', store.state.modWeb.version, { expires: '1Y' })
        window.location.reload(true)
      }
      Cookies.remove('webCheckIn-autenticado')
      if (route.query.log !== undefined) {
        Cookies.set('webCheckIn-habilitarLog', true, { expires: '1Y' })
      }
    })

    function funcOk () {
      mensaje.value = ''
      if (password.value !== '') {
        const enviar = { clave: password.value }
        ejecutar.funcEjecutar('INFOLogin', enviar)
          .then(res => {
            if (res.resultado === 'Aceptar') {
              Cookies.set('webCheckIn-autenticado', true, { expires: '8h' })
              store.commit('modWeb/autenticar', { conexiones: '' })
              store.commit('modWeb/autenticar', {
                estaAutenticado: Cookies.get('webCheckIn-autenticado')
              })
              router.push('/')
            } else {
              store.commit('modWeb/autenticar', { cadenaAutenticacion: 'res.conexion', estaAutenticado: false })
              mensaje.value = 'Clave Incorrecta.'
            }
          })
          .catch(err => log.err(err))
      } else {
        mensaje.value = 'Ingrese Password'
      }
    }

    return {
      funcOk,
      usuario,
      password,
      cuentas,
      mensaje
    }
  },
  methods: {
  }
}
</script>

<style scoped>
  .bg-login {
    background-color : #fff
  }
  .fondo-pantalla {
    background-image: linear-gradient(to right, #1F3440, #6297b6)
  }
  .form-header {
    background: #021e26;
    text-align: center;
    padding: 15px 0 20px;
    clip-path: polygon(0 0, 100% 0%, 100% 84%, 0% 100%);
  }
  .form-header img {
    vertical-align: top;
    width: 10rem;
  }
  .form-header h4 {
    color: #fff;
    font-family:Arial, Helvetica, sans-serif;
    font-weight: lighter;
    margin-top: 5px;
    margin-bottom: 5px;
  }
  .form-header span {
    color: #FF7515;
    font-family:Arial, Helvetica, sans-serif;
    font-weight: 'Arial Narrow Bold', sans-serif;
  }
  .form-header h5 {
    color: #fff;
    font-family: Roboto;
    font-weight: lighter;
    margin-top: 5px;
    margin-bottom: 5px;
  }
  .sin-cuenta {
    color: #021e26;
    font-family: Roboto;
    font-weight: normal;
    font-size: 0.75rem;
    margin-bottom: 10px;
    margin-top: 15px;
  }
  .sin-cuenta a {
    color: #C8341A;
  }
  .olvide-password {
    color: #021e26;
    font-family: Roboto;
    font-weight: normal;
    font-size: 0.5rem;
  }
  .mensaje {
    color: #C8341A;
    font-family: Roboto;
    font-weight: normal;
    font-size: 0.75rem;
    margin-top: 5px;
    margin-bottom: 5px;
  }
  .css-boton {
    color: #FFF;
    background-color: #C8341A;
    font-family: Roboto;
    font-weight: normal;
    font-size: 1rem;
    margin-bottom: 10px;
    margin-top: 15px;
  }

</style>
