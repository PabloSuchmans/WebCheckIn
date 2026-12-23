<template>
  <q-card class="q-pa-sm my-card text-white" style="background: #455A64" v-if="datosEmail.mostrar">
    <q-card-section>
      <div class="text-subtitle2 text-center">{{textoEncabezado !== '' ? textoEncabezado : 'Adjunte y envíe la documentación'}}</div>
    </q-card-section>
    <q-card-section class="row justify-center items-center">
      <div class="col-xs-12 col-sm-10 col-lg-8">
        <q-uploader
          label="Subir Documentos"
          color="grey-9"
          :max-file-size="20000000"
          square
          flat
          dark
          @added="fileSelected"
          @removed="fileRemoved"
          multiple
          hide-upload-btn
          style="width: auto; height: auto;"
        />
      </div>
    </q-card-section>
    <!-- <q-card-section class="row">
      <div class="col-xs-12 floating-label">
        <label>Mensaje:</label>
        <textarea class="full-width multiple-lines" style="min-height: 10rem;" v-model="observaciones"></textarea>
      </div>
    </q-card-section> -->
    <q-card-section class="row justify-end" v-if="!ocultarEnviar">
      <div class="col-xs-4 text-right">
        <q-btn class="q-ma-sm" color="grey-8" label="Enviar Email" @click="enviarMail()" glossy :disable="selected_file.length === 0"></q-btn>
      </div>
    </q-card-section>
  </q-card>
</template>

<script>
import mostrarLog from '../components/consoleLog.js'
import md5 from 'js-md5'
import { ref, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useStore } from 'vuex'

export default {
  props: {
    datosEmail: {
      required: true,
      type: Object
    },
    ocultarEnviar: {
      required: true,
      type: Boolean
    },
    textoEncabezado: {
      required: true,
      type: String
    }
  },
  setup (props, context) {
    const $q = useQuasar()
    const log = mostrarLog()
    const store = useStore()
    const selectedFile = ref([])

    watch(() => props.datosEmail, (newValue) => {
      if (newValue && newValue.enviar) {
        enviarMail()
      }
    })

    watch(
      () => [props.datosEmail.mostrar, selectedFile.value.length],
      () => {
        context.emit('habilitaEnvio', !props.datosEmail.mostrar || selectedFile.value.length > 0)
      },
      { immediate: true }
    )

    function fileSelected (file) {
      log.log(file)
      file.forEach(item => {
        selectedFile.value.push(item)
      })
      log.log('selected_file', selectedFile.value)
      // this.check_if_document_upload = true
    }

    function fileRemoved (file) {
      log.log(file)
      selectedFile.value.forEach((item, index) => {
        file.forEach(itemFile => {
          if (item.name === itemFile.name) {
            log.log('indice: ', index)
            selectedFile.value.splice(index, 1)
          }
        })
      })
      // this.check_if_document_upload = true
    }

    function enviarMail () {
      $q.loading.show()
      const destino = props.datosEmail.emailList.to[0]?.email || ''
      if (!destino) {
        $q.loading.hide()
        context.emit('respuestaEmail', { resultado: 'Cancelar', mensaje: 'No se pudo enviar el email: falta el email del hotel.' })
        return
      }
      const fd = new FormData()
      selectedFile.value.forEach(item => {
        fd.append('archivos[]', item)
      })
      if (props.datosEmail.archivosAdjuntos !== undefined && props.datosEmail.archivosAdjuntos !== '' && props.datosEmail.archivosAdjuntos !== null) {
        fd.append('archivos[]', props.datosEmail.archivosAdjuntos, props.datosEmail.archivosAdjuntos.filename)
      }

      const enviar = {
        debugLevel: 0,
        subject: props.datosEmail.subject,
        emailAuth: {
          user: store.state.modWeb.emailAuth.user,
          pass: store.state.modWeb.emailAuth.pass
        },
        emailList: {
          to: props.datosEmail.emailList.to,
          cc: props.datosEmail.emailList.cc,
          bcc: props.datosEmail.emailList.bcc,
          replyTo: props.datosEmail.emailList.replyTo,
          from: props.datosEmail.emailList.from
        },
        templateParams: props.datosEmail.templateParams
      }
      fd.append('data', new Blob([JSON.stringify(enviar)]))
      fetch('https://www.creadoresdesoft.com.ar/emailServer/enviarEmail.php?slug=' + md5(enviar.emailAuth.user + enviar.emailAuth.pass), {
        method: 'post',
        body: fd
      })
        .then(res => res.json())
        .then(data => {
          log.log('data', data)
          context.emit('respuestaEmail', data)
        })
        .catch(error => {
          log.err('error', error)
          context.emit('respuestaEmail', { resultado: 'Cancelar', mensaje: 'No se pudo conectar con el servidor de emails.' })
        })
        .finally(() => {
          $q.loading.hide()
        })
    }

    return {
      fileSelected,
      fileRemoved,
      enviarMail,
      selectedFile
    }
  }
}
</script>
