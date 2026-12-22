<?php
  include_once 'clase_conectar_bd.php';
  include_once 'clase_abm.php';
  include_once 'utilidades.php';

  class TiposDatosRegistro extends ABMC {

    public function validar() {
      parent::validar();
      // $this->mensajeValidacion('mensajes de error');
    }
  }

  $TiposDatos = new TiposDatosRegistro();
  $TiposDatos->enlace_bd = $base_datos->enlace_bd;
  $TiposDatos->nombre_tabla = 'tipos_datos';
  $TiposDatos->clave_unica = 'nro_tipo_dato';

  $datos_recibidos = obtenerDatosPOST();
  // se espera un json similar a este 
  // {"accion":"ingresar","numero_registro":"0","clave_unica":"nro_tipo_habitacion","datos":{"nombre":"Horona Cafrune","stock":"3","mayores":"2","menores":"1"}}

  echo funcRespuesta($TiposDatos->ejecutar($datos_recibidos));

?>
