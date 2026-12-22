<?php
  include_once 'clase_conectar_bd.php';
  include_once 'clase_info.php';
  include_once 'utilidades.php';

  $TiposDatosInfo = new Info();
  $TiposDatosInfo->enlace_bd = $base_datos->enlace_bd;

  $datos_recibidos = obtenerDatosPOST();

  $TiposDatosInfo->sql = '
    select * from tipos_datos
  ';
  
  echo funcRespuesta($TiposDatosInfo->ejecutar($datos_recibidos));

?>
