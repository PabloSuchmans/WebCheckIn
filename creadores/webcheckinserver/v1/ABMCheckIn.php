<?php
  include_once 'clase_conectar_bd.php';
  include_once 'clase_abm.php';
  include_once 'utilidades.php';

  class CheckInRegistro extends ABMC {

    public function validar() {
      parent::validar();
      // $this->mensajeValidacion('mensajes de error');
    }
  }

  $CheckIn = new CheckInRegistro();
  $CheckIn->enlace_bd = $base_datos->enlace_bd;
  $CheckIn->nombre_tabla = 'checkin';
  $CheckIn->clave_unica = 'nro_checkin';

  $datos_recibidos = obtenerDatosPOST();
  $datos_recibidos_json = obtenerDatosPOST(FORMATO_CADENA);
  if (isset($datos_recibidos['accion'])) {
    $respuesta = array('resultado' => ACEPTAR, 'mensaje' => '');
    try {
      $base_datos->comenzar_transaccion();

      $envio = array(
        'accion' => $datos_recibidos['accion'], 
        'clave_unica' => 'nro_checkin',
        'numero_registro' => $datos_recibidos['numero_registro'],
        'datos' => array(
          'codigo_reserva' => $datos_recibidos['datos']['codigo_reserva'],
          'nro_reserva' => $datos_recibidos['datos']['nro_reserva'],
          'nro_hotel' => $datos_recibidos['datos']['nro_hotel'],
          'json' => $datos_recibidos_json
        )
      );
        
      $respuestaCheckIn = $CheckIn->ejecutar($envio);
      if ($respuestaCheckIn['resultado'] !== ACEPTAR) {
        throw new Exception('No se pudo guardar la transaccion, error=, ' . funcRespuesta($respuestaCheckIn));
      }

      $base_datos->commit_transaccion();
    } catch (exception $e) {
      $base_datos->rollback_transaccion();
      $respuesta = array('resultado' => CANCELAR, 'mensaje' => $e->getMessage());

    }
  }
  echo funcRespuesta($respuesta);

?>
