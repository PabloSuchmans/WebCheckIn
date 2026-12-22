<?php
  include_once 'clase_conectar_bd.php';
  include_once 'clase_info.php';
  include_once 'utilidades.php';

  $LoginInfo = new Info();
  $LoginInfo->enlace_bd = $base_datos->enlace_bd;

  $datos_recibidos = obtenerDatosPOST();
  try {
    funcControlarParametros($datos_recibidos, array('clave'));

    $LoginInfo->sql = '
      select clave from parametros where clave=@clave
    ';


    $LoginInfo->agregarParametros('clave', $datos_recibidos['clave']);
    
    $resultado = $LoginInfo->ejecutar($datos_recibidos);
    if ($resultado['resultado'] == ACEPTAR) {
      $respuesta = array('resultado' => CANCELAR, 'mensaje' => 'No se encontro el usuario y clave');
      if ($resultado['hayDatos']) {
        $respuesta = array('resultado' => ACEPTAR);
      }
    }
  } catch (Exception $e) {
    $respuesta = array('resultado' => CANCELAR, 'mensaje' => $e->getMessage());
  }
  echo funcRespuesta($respuesta);

?>
