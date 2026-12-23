<template>
  <div class="fondo-pantalla">
    <div class="row justify-center" >
      <q-card class="col-xs-12 col-sm-12 col-md-6 col-lg-6 q-pa-md q-ma-sm text-center ">
        <q-img
          :src="imagenLogo"
          style="width: 300px"
        >
        </q-img>

        <h5 class="q-px-md">Formulario PRE-CHECK IN </h5>

        <p class="q-px-md text-subtitle2">Complete el formulario de Pre Check In con todos los datos que se requieren, tanto del titular como de sus Acompañantes.</p>

        <p class="q-px-md text-subtitle2">Reserva Nro: {{numeroReserva}}.</p>

        <div class="q-pa-sm row">
          <div class="col-xs-12">
            <div v-for="(item, index) in datos.datos" :key="index">
              <div v-if="item.nom_clasificacion !== '' && item.nro_clasificacion !== '1'">
                <div class="row">
                  <div class="col-xs-12">
                    <span class="text-center">{{item.nom_clasificacion}}</span>
                    <q-separator color="orange" />
                  </div>
                </div>
              </div>
              <div class="row justify-left text-left">
                <div class="col-xs-12" v-if="item.valor === ''">
                  <q-input
                    class="full-width"
                    :label="item.etiqueta"
                    type="text"
                    v-model="item.respuesta"
                    v-if="item.nom_tipo_dato === 'text'"
                    style="min-width: 400px;"
                    :readonly="accion !== 'modificar'"
                  />
                  <q-input
                    class="full-width"
                    :label="item.etiqueta"
                    type="textarea"
                    v-model="item.respuesta"
                    v-if="item.nom_tipo_dato === 'textarea'"
                    style="min-width: 400px;"
                    :readonly="accion !== 'modificar'"
                  />
                  <q-input
                    class="full-width"
                    :label="item.etiqueta"
                    type="email"
                    v-model="item.respuesta"
                    v-if="item.nom_tipo_dato === 'email'"
                    style="min-width: 400px;"
                    :readonly="accion !== 'modificar'"
                  />
                  <q-input
                    :label="item.etiqueta"
                    type="number"
                    v-model.number="item.respuesta"
                    v-if="item.nom_tipo_dato === 'number'"
                    :readonly="accion !== 'modificar'"
                  />
                  <q-input
                    :label="item.etiqueta"
                    v-model="item.respuesta"
                    mask="##/##/####"
                    :rules="[ val => val && val.length > 0 || 'Ingrese una Fecha Válida']"
                    v-if="item.nom_tipo_dato === 'date'"
                    :readonly="accion !== 'modificar'"
                    >
                    <template v-slot:append>
                      <q-icon name="event" class="cursor-pointer">
                        <q-popup-proxy ref="qFechaTitular" transition-show="scale" transition-hide="scale">
                          <q-date
                            color="blue-grey"
                            v-model="item.respuesta"
                            mask="DD/MM/YYYY"
                            :locale="myLocale"
                          >
                            <div class="row items-center justify-end">
                              <q-btn v-close-popup label="Cerrar" color="primary" flat />
                            </div>
                          </q-date>
                        </q-popup-proxy>
                      </q-icon>
                    </template>
                  </q-input>

                  <q-checkbox
                    size="sm"
                    :label="item.etiqueta"
                    v-model="item.respuesta"
                    true-value="1"
                    false-value="0"
                    indeterminate-value="0"
                    color="orange"
                    v-if="item.nom_tipo_dato === 'check'"
                    :readonly="accion !== 'modificar'"
                    keep-color
                  />

                </div>
                <div v-else class="full-width">
                  <div class="row" v-if="item.nom_tipo_dato !== 'textoEncabezadoEmail'">
                    <div class="col-xs-12">
                      <div v-if="item.nom_tipo_dato === 'link'">
                        <p class="text-h6 text-center"><a :href="item.valor" target="_blank">{{item.etiqueta}}</a></p>
                      </div>
                      <div v-else>
                        <p class="text-subtitle2">{{item.valor}}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- AGREGAR DATOS DE ACOMPAÑANTES -->
        <div class="q-pa-sm row">
          <div class="col-xs-12">
            <div v-for="(item, index) in datos.companion" :key="index">
              <div v-if="item.nom_clasificacion !== ''">
                <div class="q-ma-sm row">
                  <div class="col-xs-11">
                    <span class="text-center">Datos Acompañante {{index + 1}}</span>
                  </div>
                  <div class="col-xs-1">
                    <q-icon name="delete" size="sm" color="red" @click="funcBorrarCompanion(index)"></q-icon>
                  </div>
                </div>
                <q-separator color="orange" />
              </div>
              <div class="row justify-left text-left" v-for="(itemCompanion, keyCompanion, indexCompanion) in item" :key="indexCompanion">
                <div class="col-xs-12" v-if="itemCompanion.valor === ''" key="valores">
                  <q-input
                    class="full-width"
                    :label="itemCompanion.etiqueta"
                    type="text"
                    v-model="itemCompanion.respuesta"
                    v-if="itemCompanion.nom_tipo_dato === 'text'"
                    style="min-width: 400px;"
                    :readonly="accion !== 'modificar'"
                  />
                  <q-input
                    class="full-width"
                    :label="itemCompanion.etiqueta"
                    type="textarea"
                    v-model="itemCompanion.respuesta"
                    v-if="itemCompanion.nom_tipo_dato === 'textarea'"
                    style="min-width: 400px;"
                    :readonly="accion !== 'modificar'"
                  />
                  <q-input
                    :label="itemCompanion.etiqueta"
                    type="number"
                    v-model.number="itemCompanion.respuesta"
                    v-if="itemCompanion.nom_tipo_dato === 'number'"
                    :readonly="accion !== 'modificar'"
                  />
                  <q-input
                    :label="itemCompanion.etiqueta"
                    v-model="itemCompanion.respuesta"
                    mask="##/##/####"
                    :rules="[ val => val && val.length > 0 || 'Ingrese una Fecha Válida']"
                    v-if="itemCompanion.nom_tipo_dato === 'date'"
                    :readonly="accion !== 'modificar'"
                    >
                    <template v-slot:append>
                      <q-icon name="event" class="cursor-pointer">
                        <q-popup-proxy ref="qFechaCompanion" transition-show="scale" transition-hide="scale">
                          <q-date
                            color="blue-grey"
                            v-model="itemCompanion.respuesta"
                            mask="DD/MM/YYYY"
                            :locale="myLocale"
                          >
                            <div class="row items-center justify-end">
                              <q-btn v-close-popup label="Cerrar" color="primary" flat />
                            </div>
                          </q-date>
                        </q-popup-proxy>
                      </q-icon>
                    </template>
                  </q-input>

                  <q-checkbox
                    size="sm"
                    :label="itemCompanion.etiqueta"
                    v-model="itemCompanion.respuesta"
                    true-value="1"
                    false-value="0"
                    indeterminate-value="0"
                    color="orange"
                    v-if="item.nom_tipo_dato === 'check'"
                    :readonly="accion !== 'modificar'"
                    keep-color
                  />
                </div>
                <div v-else class="full-width">
                  <div class="row">
                    <div class="col-xs-12">
                      <div v-if="itemCompanion.nom_tipo_dato === 'link'">
                        <p class="text-h6 text-center"><a :href="itemCompanion.valor" target="_blank">{{itemCompanion.etiqueta}}</a></p>
                      </div>
                      <p class="text-subtitle2" v-else>{{itemCompanion.valor}}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <q-btn class="q-ma-sm" glossy icon="peoples" color="brown-5" label="Agregar Acompañante" @click="funcAgregarCompanion()" v-if="accion === 'modificar'"></q-btn>
        <div class="p-pa-sm col-xs-12">
          <envio-email
            :datosEmail="datosEmail"
            :ocultarEnviar="true"
            :textoEncabezado="textoEncabezado"
            @respuestaEmail="funcRespuestaEmail($event)"
            @habilitaEnvio="funcHabilitarEnvio($event)"
          ></envio-email>
        </div>
        <q-btn class="q-ma-sm" glossy icon="send" color="blue-grey-5" label="Enviar Formulario" @click="funcEnviarDatos()" :loading="guardando" :disable="guardando || (!habilitaEnvio && datosEmail.mostrar)" v-if="accion === 'modificar'"></q-btn>
        <q-btn class="q-ma-sm" glossy icon="print" color="blue-grey-5" label="Imprimir Formulario" @click="funcGenerarPdf()" v-if="accion !== 'modificar'"></q-btn>
      </q-card>
    </div>
  </div>
</template>

<script>
import mostrarLog from '../components/consoleLog'
import pedirDatos from '../components/pedirDatos'
import formatoFechas from '../components/formatoFechas'
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStore } from 'vuex'
import { useQuasar, Cookies } from 'quasar'
import envioEmail from '../components/envioEmail'
import jsPDF from 'jspdf-new'

export default {
  name: 'formularioPreCheckin',
  components: { envioEmail },
  setup () {
    const log = mostrarLog()
    const ejecutar = pedirDatos()
    const formatoFecha = formatoFechas()
    const q = useQuasar()
    const store = useStore()
    const route = useRoute()
    const router = useRouter()
    const datos = ref({})
    const nroHotel = ref('')
    const numeroReserva = ref('')
    const nroReserva = ref('')
    const accion = ref('')
    const emailHotel = ref('')
    const action = ref('')
    const datosEmail = ref({
      mostrar: false
    })
    const datosCompanion = ref([])
    const numeroRegistro = ref('')
    const imagenLogo = ref('')
    const imagenBase64 = ref('')
    const textoEncabezado = ref('')
    const habilitaEnvio = ref(false)
    const guardando = ref(false)
    const pedirAdjuntos = ref(false)
    const modificar = ref(null)

    onMounted(() => {
      if (route.query.log !== undefined) {
        Cookies.set('webCheckIn-habilitarLog', true, { expires: '1Y' })
      } else {
        Cookies.remove('webCheckIn-habilitarLog')
      }
      log.log('hotel: ' + funcControlarCaracteresBase64(route.params.hotel))
      log.log('reserva: ' + funcControlarCaracteresBase64(route.params.reserva))
      log.log('accion: ' + funcControlarCaracteresBase64(route.params.accion))
      log.log('nro_reserva: ' + funcControlarCaracteresBase64(route.params.nro_reserva))

      nroHotel.value = window.atob(funcControlarCaracteresBase64(route.params.hotel))
      numeroReserva.value = window.atob(funcControlarCaracteresBase64(route.params.reserva))
      accion.value = window.atob(funcControlarCaracteresBase64(route.params.accion))
      nroReserva.value = window.atob(funcControlarCaracteresBase64(route.params.nro_reserva))

      log.log('hotel: ' + nroHotel.value)
      log.log('reserva: ' + numeroReserva.value)
      log.log('accion: ' + accion.value)
      log.log('nro_reserva: ' + nroReserva.value)

      store.commit('modWeb/imagenLogo', { imagenLogo: 'https://www.creadoresdesoft.com.ar/logos/hotel' + nroHotel.value.trim() + '.png' })
      imagenLogo.value = store.state.modWeb.imagenLogo
      funcCargarDatos()
    })

    function funcControlarCaracteresBase64 (valor) {
      // log.log('valor: ', valor)
      // const ultimosCaracteresCadena = valor.slice(-2)
      // let respuesta
      // if (ultimosCaracteresCadena === '==') {
      //   respuesta = valor.slice(0, -1)
      // } else {
      //   respuesta = valor
      // }
      // log.log('Respuesta: ', respuesta)
      return valor.replaceAll('=', '')
    }

    function funcConfigurarHotel (hotel) {
      if (!hotel) return
      emailHotel.value = hotel.email || ''
      pedirAdjuntos.value = String(hotel.pedir_adjuntos) === '1'
      datosEmail.value.mostrar = accion.value === 'modificar' && pedirAdjuntos.value
    }

    function funcCargarDatos () {
      q.loading.show()
      Promise.resolve(funcBuscarInfoCheckIn())
        .then(respu => {
          if (respu.resultado === 'Aceptar') {
            if (!respu.hayDatos) { // nunca se cargó, no hay datos asi que genero una plantilla vacía.
              const consultarClavesValores = {
                nro_hotel: nroHotel.value,
                codigo_reserva: numeroReserva.value,
                nro_reserva: nroReserva.value
              }
              ejecutar.funcEjecutar('INFOClavesValores', consultarClavesValores)
                .then(res => {
                  if (res.resultado === 'Aceptar') {
                    funcConfigurarHotel(res.hotel && res.hotel[0])
                    numeroRegistro.value = ''
                    datos.value.datos = []
                    let itemClasificacion = -1
                    res.datos.forEach(item => {
                      if (item.nro_clasificacion === itemClasificacion) {
                        item.nom_clasificacion = ''
                      } else {
                        itemClasificacion = item.nro_clasificacion
                      }
                      if (item.nro_clasificacion !== '3') {
                        datos.value.datos.push(item)
                      }
                      if (item.nom_tipo_dato === 'textoEncabezadoEmail') {
                        textoEncabezado.value = item.valor
                      }
                    })
                    datos.value.datos.forEach(item => {
                      if (item.nom_tipo_dato === 'check') {
                        item.respuesta = '0' // pongo 0 por defecto en el check
                      }
                    })
                    datos.value.companion = []
                    datos.value.codigo_reserva = numeroReserva.value
                    datos.value.nro_hotel = nroHotel.value
                    datos.value.nro_reserva = nroReserva.value
                    funcGenerarDatosCompanion(res.datos)
                  }
                })
                .catch((err) => {
                  log.err('Error INFOClavesValores: ', err)
                })
            }
          }
        })
        .finally(() => {
          q.loading.hide()
        })
    }

    function funcGenerarDatosCompanion (data) {
      if (data !== undefined) {
        log.log(data)
        funcIngresoValoresCompanion(data)
      } else {
        const enviar = {
          nro_hotel: nroHotel.value,
          codigo_reserva: numeroReserva.value,
          nro_reserva: nroReserva.value
        }
        ejecutar.funcEjecutar('INFOClavesValores', enviar)
          .then(res => {
            if (res.resultado === 'Aceptar') {
              if (res.datos.companion !== undefined && res.datos.companion > 0) {
                funcIngresoValoresCompanion(res.datos)
              }
            }
          })
      }
    }

    function funcIngresoValoresCompanion (data) {
      data.forEach(item => {
        if (item.nro_clasificacion === '3') {
          datosCompanion.value.push(item)
        }
      })
      datosCompanion.value.forEach(item => {
        if (item.nro_tipo_dato === 'check') {
          item.respuesta = '0' // pongo 0 por defecto en el check de acompañantes
        }
      })
      datos.value.companion = []
    }

    function funcAgregarCompanion () {
      datos.value.companion.push(JSON.parse(JSON.stringify(datosCompanion.value)))
      log.log('datos', datos.value)
    }

    function funcBorrarCompanion (indice) {
      datos.value.companion.splice(indice, 1)
    }

    function funcEnviarDatos () {
      if (guardando.value) return
      guardando.value = true
      q.loading.show()
      let enviar = ''
      if (numeroRegistro.value !== '') {
        enviar = {
          accion: 'modificar',
          clave_unica: 'nro_checkin',
          numero_registro: numeroRegistro.value,
          datos: datos.value
        }
      } else {
        enviar = {
          accion: 'ingresar',
          datos: datos.value
        }
      }
      ejecutar.funcEjecutar('ABMCheckIn', enviar)
        .then(resp => {
          if (resp && resp.resultado === 'Aceptar') {
            return Promise.resolve(funcBuscarInfoCheckIn())
              .then(respu => {
                if (respu.resultado === 'Aceptar' && respu.hayDatos) {
                  modificar.value = true
                  funcCargarDatosEmail()
                } else {
                  guardando.value = false
                  q.loading.hide()
                  q.notify({
                    color: 'red-5',
                    textColor: 'white',
                    icon: 'thumb_down',
                    message: 'No se pudieron guardar los datos del formulario.'
                  })
                }
              })
          }
          guardando.value = false
          q.loading.hide()
          q.notify({
            color: 'red-5',
            textColor: 'white',
            icon: 'thumb_down',
            message: (resp && resp.mensaje) || 'No se pudieron guardar los datos del formulario.'
          })
        })
        .catch(err => {
          log.err(err)
          guardando.value = false
          q.loading.hide()
          q.notify({
            color: 'red-5',
            textColor: 'white',
            icon: 'thumb_down',
            message: 'No se pudieron guardar los datos del formulario.'
          })
        })
    }

    function funcBuscarInfoCheckIn () {
      const consultar = {
        accion: 'consultar',
        nro_hotel: nroHotel.value,
        codigo_reserva: numeroReserva.value,
        nro_reserva: nroReserva.value
      }
      const respuesta = ejecutar.funcEjecutar('INFOCheckIn', consultar)
        .then(res => {
          if (res.resultado === 'Aceptar') {
            if (res.hayDatos) {
              funcConfigurarHotel(res.hotel && res.hotel[0])
              datos.value = JSON.parse(JSON.stringify(res.datos))
              if (datos.value.companion && datos.value.companion.length > 0) {
                datos.value.companion[0].forEach(item => {
                  datosCompanion.value.push(JSON.parse(JSON.stringify(item)))
                })
                datosCompanion.value.forEach(item => {
                  item.respuesta = ''
                })
              } else {
                funcGenerarDatosCompanion()
              }
              modificar.value = true
              numeroRegistro.value = res.numero_registro
              return { resultado: 'Aceptar', hayDatos: true }
            } else {
              return { resultado: 'Aceptar', hayDatos: false }
            }
          } else {
            return { resultado: 'Cancelar', hayDatos: false }
          }
        })
      return respuesta
    }

    function funcGenerarPdf () {
      const Reserva = 'Reserva Nro. ' + numeroReserva.value
      // eslint-disable-next-line new-cap
      const doc = new jsPDF()

      log.log(datos)
      // ENCABEZADO
      funcEncabezadoPdf(doc, Reserva)

      // CICLO DE RENGLONES
      let linea = 45
      datos.value.datos.forEach(item => {
        if (item.valor !== '') {
          doc.setFontSize(12)
          doc.text(item.valor, 10, linea, null, null, 'left')
          linea = linea + 5
        } else {
          doc.setFontSize(10)
          doc.text(item.etiqueta, 10, linea, null, null, 'left')
          // eslint-disable-next-line no-prototype-builtins
          if (item.hasOwnProperty('respuesta')) {
            doc.text(item.respuesta.toString(), 90, linea, null, null, 'left')
          }
        }
        linea = linea + 5
        // SALTO DE PAGINA
        if (linea >= 280) {
          doc.addPage()
          funcEncabezadoPdf(doc, Reserva)
          linea = 45
        }
      })
      datos.value.companion.forEach(data => {
        doc.setFontSize(12)
        linea = linea + 5
        doc.text('- Datos Acompañante: ', 10, linea, null, null, 'left')
        linea = linea + 5
        data.forEach(item => {
          if (item.valor !== '') {
            doc.setFontSize(12)
            doc.text(item.valor, 10, linea, null, null, 'left')
          } else {
            doc.setFontSize(10)
            doc.text(item.etiqueta, 10, linea, null, null, 'left')
            // eslint-disable-next-line no-prototype-builtins
            if (item.hasOwnProperty('respuesta')) {
              doc.text(item.respuesta.toString(), 90, linea, null, null, 'left')
            }
          }
          linea = linea + 5
          // SALTO DE PAGINA
          if (linea >= 280) {
            doc.addPage()
            funcEncabezadoPdf(doc, Reserva)
            linea = 45
          }
        })
      })
      // GUARDAR EXTRACTO
      doc.save('Reserva_' + numeroReserva.value + '.pdf')
    }

    function funcEncabezadoPdf (doc, Reserva) {
      const time = new Date()
      doc.setFontSize(8)
      doc.text('Fecha impresión: ' + formatoFecha.convertirDateAStr(new Date()), 178, 8, 'right')
      doc.text(time.toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true }), 190, 8, 'right')

      doc.setFontSize(14)
      if (Reserva !== '') {
        doc.text(Reserva, 10, 25, 'left')
      }

      doc.setFontSize(14)
      doc.text('Formulario Pre-Check In', 105, 15, 'center')
      // Black square with rounded corners
      doc.setDrawColor(0)
      doc.line(10, 30, 200, 30)
    }

    function funcCargarDatosEmail () {
      if (!emailHotel.value || !emailHotel.value.trim()) {
        guardando.value = false
        q.loading.hide()
        q.notify({
          color: 'red-5',
          textColor: 'white',
          icon: 'thumb_down',
          message: 'No se pudo enviar el email: el hotel no tiene email configurado.'
        })
        return
      }
      let datosHotel = ''
      let datosHuesped = ''
      let datosCompanion = ''
      let subject = ''
      let plantilla = ''

      datos.value.datos.forEach(element => {
        if (element.nro_clasificacion === '1') { // datosHotel
          if (element.valor !== '') {
            datosHotel += `<tr style="text-align:left;padding:5px 0;">
                              <th style="padding: 0 5px 0 0;">${element.etiqueta}</th>
                              <td style="padding: 0 5px;">${element.valor}</td>
                            </tr>`
          } else {
            datosHotel += `<tr style="text-align:left;padding:5px 0;">
                              <th style="padding: 0 5px 0 0;">${element.etiqueta}</th>
                              <td style="padding: 0 5px;">${element.respuesta !== undefined ? element.respuesta : ''}</td>
                            </tr>`
          }
        }
        if (element.nro_clasificacion === '2') { // datosHuesped
          if (element.valor !== '') {
            datosHuesped += `<tr style="text-align:left;padding:5px 0;">
                              <th style="padding: 0 5px 0 0;">${element.etiqueta}</th>
                              <td style="padding: 0 5px;">${element.valor}</td>
                            </tr>`
          } else {
            if (element.nom_tipo_dato === 'check') {
              datosHuesped += `<tr style="text-align:left;padding:5px 0;">
                                <th style="padding: 0 5px 0 0;">${element.etiqueta}</th>
                                <td style="padding: 0 5px;">${element.respuesta === '0' ? 'NO' : 'SI'}</td>
                              </tr>`
            } else {
              datosHuesped += `<tr style="text-align:left;padding:5px 0;">
                                <th style="padding: 0 5px 0 0;">${element.etiqueta}</th>
                                <td style="padding: 0 5px;">${element.respuesta !== undefined ? element.respuesta : ''}</td>
                              </tr>`
            }
          }
        }
      })

      datos.value.companion.forEach(element => { // datosCompanion
        element.forEach(item => {
          if (item.valor !== '') {
            datosCompanion += `<tr style="text-align:left;padding:5px 0;">
                                  <th style="padding: 0 5px 0 0;">${item.etiqueta}</th>
                                  <td style="padding: 0 5px;">${item.valor}</td>
                                </tr>`
          } else {
            if (item.nom_tipo_dato === 'check') {
              datosCompanion += `<tr style="text-align:left;padding:5px 0;">
                                    <th style="padding: 0 5px 0 0;">${item.etiqueta}</th>
                                    <td style="padding: 0 5px;">${item.respuesta === '0' ? 'NO' : 'SI'}</td>
                                  </tr>`
            } else {
              datosCompanion += `<tr style="text-align:left;padding:5px 0;">
                                    <th style="padding: 0 5px 0 0;">${item.etiqueta}</th>
                                    <td style="padding: 0 5px;">${item.valor !== '' ? item.valor : item.respuesta}</td>
                                  </tr>`
            }
          }
        })
      })

      subject = 'Formulario Pre-Check In Reserva: ' + numeroReserva.value
      plantilla = 'templates/webCheckin/mail-pre-checkin.html'

      datosEmail.value = {
        subject: subject,
        emailList: {
          to: [
            {
              email: emailHotel.value.trim(),
              nombre: ''
            }
          ],
          cc: [],
          bcc: [],
          replyTo: {},
          from: {
            nombre: 'Formulario Pre-CheckIn'
          }
        },
        templateParams: {
          name: plantilla,
          codigo_reserva: numeroReserva.value,
          datos_hotel: datosHotel,
          datos_huesped: datosHuesped,
          datos_companion: datosCompanion
        },
        mostrar: accion.value === 'modificar' && pedirAdjuntos.value,
        enviar: true
      }
    }

    function funcRespuestaEmail (evento) {
      q.loading.hide()
      guardando.value = false
      if (evento && evento.resultado === 'Aceptar') {
        q.notify({
          color: 'green-5',
          textColor: 'white',
          icon: 'thumb_up',
          message: 'La documentación fué enviada al Hotel.'
        })
        router.push('/formulario-enviado')
      } else {
        q.notify({
          color: 'red-5',
          textColor: 'white',
          icon: 'thumb_down',
          message: (evento && evento.mensaje) || 'No se pudo enviar el email. Intente nuevamente.'
        })
      }
    }

    function funcHabilitarEnvio (evento) {
      habilitaEnvio.value = evento
    }

    return {
      funcRespuestaEmail,
      funcHabilitarEnvio,
      funcGenerarPdf,
      funcEnviarDatos,
      funcAgregarCompanion,
      funcBorrarCompanion,
      datos,
      nroHotel,
      numeroReserva,
      accion,
      emailHotel,
      action,
      datosEmail,
      datosCompanion,
      numeroRegistro,
      imagenLogo,
      imagenBase64,
      textoEncabezado,
      habilitaEnvio,
      guardando,
      funcCargarDatosEmail
    }
  }
}
</script>

<style lang="sass" scoped>
.transferencia
  text-transform: uppercase
  font-weight: bold
  -webkit-box-shadow: 5px 5px 5px 0px rgba(0,0,0,0.75)
  -moz-box-shadow: 5px 5px 5px 0px rgba(0,0,0,0.75)
  box-shadow: 5px 5px 5px 0px rgba(0,0,0,0.75)
  border-radius: 5px
  border: 0px
  padding: 5px 15px 5px 15px
  background-color: #c3c3c3

.fondo-pantalla
  background: linear-gradient(90deg, rgba(2,0,36,1) 0%, rgba(255,223,238,0.5970763305322129) 51%, rgba(2,0,36,1) 100%)

</style>
