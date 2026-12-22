import { ref } from 'vue'
import { date } from 'quasar'

export default function formatoFechas () {
  const myLocale = ref({
    /* starting with Sunday */
    days: 'Domingo_Lunes_Martes_Miércoles_Jueves_Viernes_Sábado'.split('_'),
    daysShort: 'Dom_Lun_Mar_Mié_Jue_Vie_Sáb'.split('_'),
    months: 'Enero_Febrero_Marzo_Abril_Mayo_Junio_Julio_Agosto_Septiembre_Octubre_Noviembre_Diciembre'.split('_'),
    monthsShort: 'Ene_Feb_Mar_Abr_May_Jun_Jul_Ago_Sep_Oct_Nov_Dic'.split('_'),
    firstDayOfWeek: 1
  })
  const monthNames = ref(['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'])

  function convertirStrADate (fechaStr) {
    // CONVERTIR FORMATO TEXTO DD/MM/YYYY EN new Date().
    return new Date(parseInt(fechaStr.substr(6, 4)), (parseInt(fechaStr.substr(3, 2)) - 1), parseInt(fechaStr.substr(0, 2)))
  }

  function convertirDateAStr (fechaDate) {
    // CONVERTIR FORMATO new Date() a TEXTO DD/MM/YYYY.
    const dia = padLeft(fechaDate.getDate(), 2)
    const mes = padLeft(fechaDate.getMonth() + 1, 2)
    const anio = padLeft(fechaDate.getFullYear(), 4)
    return (dia + '/' + mes + '/' + anio)
  }

  function convertirDateAStrInicioMes (fechaDate) {
    // CONVERTIR FORMATO new Date() a TEXTO DD/MM/YYYY.
    const mes = padLeft(fechaDate.getMonth() + 1, 2)
    const anio = padLeft(fechaDate.getFullYear(), 4)
    return ('01/' + mes + '/' + anio)
  }

  function diferenciaDias (fechaDesde, fechaHasta) {
    // SACAR DIFERENCIA DE DIAS ENTRE FECHAS CON FORMATO new Date().
    return ((fechaHasta - fechaDesde) / 86400000)
  }

  function sumarDias (fecha, dias) {
    // SUMAR DIAS A UNA FECHA CON FORMATO new Date().
    return fecha.setDate(fecha.getDate() + dias)
  }

  function restarDias (fecha, dias) {
    // RESTAR DIAS A UNA FECHA CON FORMATO new Date().
    return fecha.setDate(fecha.getDate() - dias)
  }

  function padLeft (value, length) {
    // AGREGAR UN CERO A LA IZQUIERDA SI LA FECHA TIENE UN SOLO DIGITO.
    return value.toString().padStart(length, '0')
  }

  function invertirFechaStrAStr (fecha) {
    // INVERTIR FORMATO STR YYYY-MM-DD A STR DD-MM-YYYY
    if (fecha === undefined) {
      return ''
    } else {
      return fecha.substr(8, 2) + '/' + fecha.substr(5, 2) + '/' + fecha.substr(0, 4)
    }
  }

  function convertirStrParaGuardar (fecha) {
    // CONVERTIR FECHA STR DD/MM/YYYY A YYYY-MM-DD PARA GUARDAR.
    if (fecha === undefined) {
      return ''
    } else {
      return fecha.substr(6, 4) + '-' + fecha.substr(3, 2) + '-' + fecha.substr(0, 2)
    }
  }

  function convertirDateAStrParaBuscar (fecha) {
    // CONVERTIR FECHA STR new Date() A YYYYMMDD PARA BUSCAR.
    if (fecha === undefined) {
      return ''
    } else {
      const dia = padLeft(fecha.getDate(), 2)
      const mes = padLeft(fecha.getMonth() + 1, 2)
      const anio = padLeft(fecha.getFullYear(), 4)
      return (anio + mes + dia)
    }
  }

  function convertirStrAStrParaBuscar (fecha) {
    // CONVERTIR FECHA STR DD/MM/YYYY A YYYYMMDD PARA BUSCAR.
    if (fecha === undefined) {
      return ''
    } else {
      return fecha.substr(6, 4) + '-' + fecha.substr(3, 2) + '-' + fecha.substr(0, 2)
    }
  }

  function convertirFechaStrToStr (fecha) {
    // CONVERTIR FECHA STR YYYYMMDD A DD/MM/YYYY PARA MOSTRAR.
    if (fecha === undefined) {
      return ''
    } else {
      return fecha.substr(6, 2) + '/' + fecha.substr(4, 2) + '/' + fecha.substr(0, 4)
    }
  }

  function convertirDateAStrInicializar (fechaDate) {
    // CONVERTIR FORMATO new Date() a TEXTO YYYY/MM/DD.
    const dia = padLeft(fechaDate.getDate(), 2)
    const mes = padLeft(fechaDate.getMonth() + 1, 2)
    const anio = padLeft(fechaDate.getFullYear(), 4)
    return (anio + '-' + mes + '-' + dia)
  }

  function diferenciaFechaActual (fecha) {
    // DIFERENCIA ENTRE FECHA ACTUAL Y FECHA CON FORMATO YYYYMMDD, DEVUELVE CANTIDAD DIAS.
    if (fecha === undefined) {
      return ''
    } else {
      const hoy = new Date()
      const dia = padLeft(hoy.getDate(), 2)
      const mes = padLeft(hoy.getMonth(), 2)
      const anio = padLeft(hoy.getFullYear(), 4)

      const fecha1 = new Date(anio, mes, dia)
      const fecha2 = new Date(fecha.substr(0, 4), fecha.substr(4, 2) - 1, fecha.substr(6, 2))
      const diferenciaDias = date.getDateDiff(fecha2, fecha1, 'days')
      return diferenciaDias
    }
  }
  function convertirStrBuscarMercadopago (fecha) {
    // CONVERTIR FECHA STR DD/MM/YYYY A YYYYMMDD PARA BUSCAR.
    if (fecha === undefined) {
      return ''
    } else {
      return fecha.substr(6, 4) + '-' + fecha.substr(3, 2) + '-' + fecha.substr(0, 2) + 'T00:00:00.000-04:00'
    }
  }

  function convertirMercadopagoAStr (fecha) {
    // CONVERTIR FECHA 2021-12-01T00:03:24.000-04:00 A DD/MM/AA
    if (fecha === undefined || fecha === null) {
      return ''
    } else {
      return fecha.substr(8, 2) + '-' + fecha.substr(5, 2) + '-' + fecha.substr(0, 4)
    }
  }

  function convertirDateAStrInicioMesAnterior (fecha) {
    // CONVERTIR FORMATO new Date() a TEXTO DD/MM/YYYY.
    const dato = fecha.setMonth(fecha.getMonth() - 1) // obtengo la fecha del mes anterior
    const dato2 = new Date(dato)
    const mes = padLeft(dato2.getMonth() + 1, 2) // extraigo el mes
    const anio = padLeft(dato2.getFullYear(), 4) // extraigo el año
    return (`${monthNames.value[parseInt(mes) - 1]} de ${anio}`)
  }

  function convertirFechaHoraAStr (fecha) {
    // CONVERTIR FECHA 2022-06-28 15:47:48 A DD/MM/AA HH:MM:SS
    if (fecha === undefined || fecha === null) {
      return ''
    } else {
      return `${fecha.substr(8, 2)}-${fecha.substr(5, 2)}-${fecha.substr(0, 4)} ${fecha.substr(11, 2)}:${fecha.substr(14, 2)}:${fecha.substr(17, 2)}`
    }
  }

  return {
    myLocale,
    convertirStrADate,
    convertirDateAStrInicioMes,
    convertirDateAStr,
    diferenciaDias,
    sumarDias,
    restarDias,
    padLeft,
    invertirFechaStrAStr,
    convertirStrParaGuardar,
    convertirDateAStrParaBuscar,
    convertirStrAStrParaBuscar,
    convertirFechaStrToStr,
    convertirDateAStrInicializar,
    diferenciaFechaActual,
    convertirStrBuscarMercadopago,
    convertirMercadopagoAStr,
    convertirDateAStrInicioMesAnterior,
    convertirFechaHoraAStr
  }
}
