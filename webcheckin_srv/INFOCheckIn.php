<?php
  include_once 'clase_conectar_bd.php';
  include_once 'clase_info.php';
  include_once 'utilidades.php';

  $CheckInInfo = new Info();
  $CheckInInfo->enlace_bd = $base_datos->enlace_bd;

  $HotelInfo = new Info();
  $HotelInfo->enlace_bd = $base_datos->enlace_bd;

  $datos_recibidos = obtenerDatosPOST();

  if (!isset($datos_recibidos['numero_registro'])) {
    $CheckInInfo->sql = '
      select 
        * 
      from checkin
      where
        checkin.nro_hotel = @nro_hotel and
        checkin.codigo_reserva = @codigo_reserva and
        checkin.nro_reserva = @nro_reserva
    '; 
  } else {
    $CheckInInfo->sql = '
      select 
        * 
      from checkin
    ';
  }
  // exit;
  $CheckInInfo->agregarParametros('nro_hotel', $datos_recibidos['nro_hotel']);
  $CheckInInfo->agregarParametros('codigo_reserva', $datos_recibidos['codigo_reserva']);
  $CheckInInfo->agregarParametros('nro_reserva', $datos_recibidos['nro_reserva']);
  if (isset($_GET['testing'])) {
    // $CheckInInfo->ver_SQL = 1;
  }
  $respuestaCheckIn = $CheckInInfo->ejecutar($datos_recibidos);
  if ($respuestaCheckIn['resultado'] == ACEPTAR and $respuestaCheckIn['hayDatos']) {
    $numero_registro = $respuestaCheckIn['datos'][0]['nro_checkin'];
    // $json = $respuestaCheckIn['datos'][0]['json'];
    // echo 'json----------------------------';
    // print_r($json);
    // $json_convertido = mb_convert_encoding($json, "UTF-8", mb_detect_encoding($json, "UTF-8, ISO-8859-1, ISO-8859-15", true));
    // echo 'json_convertido----------------------------';
    // print_r($json_convertido);
    // $json_array = json_decode($json_convertido, TRUE);
    // echo 'json_array----------------------------';
    // print_r($json_array);
    // exit;    
    if (isset($_GET['testing'])) {
      // echo '0';
      print_r('' . $respuestaCheckIn['datos'][0]['json'] . '');
      // exit;
    }
    $respuestaCheckIn = json_decode_nice($respuestaCheckIn['datos'][0]['json'], TRUE);
    $respuestaCheckIn['resultado'] = ACEPTAR;
    $respuestaCheckIn['hayDatos'] = TRUE;
    $respuestaCheckIn['numero_registro'] = $numero_registro;
    unset($respuestaCheckIn['accion']);

    $HotelInfo->sql = 'select * from hoteles where nro_hotel = @nro_hotel';
    $HotelInfo->agregarParametros('nro_hotel', $datos_recibidos['nro_hotel']);
    $respuestaHotel = $HotelInfo->ejecutar();
    if ($respuestaHotel['resultado'] == ACEPTAR and $respuestaHotel['hayDatos']) {
      $respuestaCheckIn['hotel'] = $respuestaHotel['datos'];
    }
  }

  echo funcRespuesta($respuestaCheckIn);
 
  
  function json_decode_nice($json, $assoc = TRUE){
    $json = trim($json);

    // Normalizar saltos
    $json = str_replace(["\r\n", "\r", "\n"], "\\n", $json);

    $data = json_decode($json, $assoc);

    if ($data === null) {
        throw new Exception('JSON inválido: ' . json_last_error_msg());
    }

    return $data;
  }
  
?>
