<?php
  include_once 'clase_conectar_bd.php';
  include_once 'clase_info.php';
  include_once 'utilidades.php';

  $ClasificacionInfo = new Info();
  $ClasificacionInfo->enlace_bd = $base_datos->enlace_bd;

  $datos_recibidos = obtenerDatosPOST();

  $ClasificacionInfo->sql = '
    select * from clasificacion
  ';
  
  echo funcRespuesta($ClasificacionInfo->ejecutar($datos_recibidos));

?>
