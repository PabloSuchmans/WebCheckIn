<?php
  include_once 'clase_conectar_bd.php';
  include_once 'clase_info.php';
  include_once 'utilidades.php';

  $HotelesInfo = new Info();
  $HotelesInfo->enlace_bd = $base_datos->enlace_bd;

  $datos_recibidos = obtenerDatosPOST();

  $HotelesInfo->sql = '
    select * from hoteles
  ';
  
  echo funcRespuesta($HotelesInfo->ejecutar($datos_recibidos));

?>
