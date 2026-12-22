<?php
  include_once 'clase_conectar_bd.php';
  include_once 'clase_abm.php';
  include_once 'utilidades.php';

  class ClavesValoresRegistro extends ABMC {

    public function validar() {
      parent::validar();
      // $this->mensajeValidacion('mensajes de error');
    }
  }

  $ClavesValores = new ClavesValoresRegistro();
  $ClavesValores->enlace_bd = $base_datos->enlace_bd;
  $ClavesValores->nombre_tabla = 'clave_valor';
  $ClavesValores->clave_unica = 'nro_clave_valor';

  $datos_recibidos = obtenerDatosPOST();
  // se espera un json similar a este 
  // {"accion":"ingresar","numero_registro":"0","clave_unica":"nro_tipo_habitacion","datos":{"nombre":"Horona Cafrune","stock":"3","mayores":"2","menores":"1"}}

  echo funcRespuesta($ClavesValores->ejecutar($datos_recibidos));

?>
