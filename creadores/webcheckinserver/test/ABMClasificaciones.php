<?php
  include_once 'clase_conectar_bd.php';
  include_once 'clase_abm.php';
  include_once 'utilidades.php';

  class ClasificacionesRegistro extends ABMC {

    public function validar() {
      parent::validar();
      // $this->mensajeValidacion('mensajes de error');
    }
  }

  $Clasificaciones = new ClasificacionesRegistro();
  $Clasificaciones->enlace_bd = $base_datos->enlace_bd;
  $Clasificaciones->nombre_tabla = 'clasificacion';
  $Clasificaciones->clave_unica = 'nro_clasificacion';

  $datos_recibidos = obtenerDatosPOST();

  echo funcRespuesta($Clasificaciones->ejecutar($datos_recibidos));

?>
