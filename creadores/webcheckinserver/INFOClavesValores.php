<?php
  include_once 'clase_conectar_bd.php';
  include_once 'clase_info.php';
  include_once 'utilidades.php';

  $ClaveValorInfo = new Info();
  $ClaveValorInfo->enlace_bd = $base_datos->enlace_bd;
  // $ClaveValorInfo->ver_SQL = 1;

  $HotelInfo = new Info();
  $HotelInfo->enlace_bd = $base_datos->enlace_bd;

  $datos_recibidos = obtenerDatosPOST();

  if (!isset($datos_recibidos['nro_hotel'])) {
    $ClaveValorInfo->sql = 'select * from clave_valor';
    $respuestaClaveValor = $ClaveValorInfo->ejecutar($datos_recibidos);
  } else {
    $ClaveValorInfo->sql = '
    select 
        clave_valor.*,
        clasificacion.nombre as nom_clasificacion,
        tipos_datos.nombre as nom_tipo_dato
      from clave_valor 
      inner join clasificacion on clasificacion.nro_clasificacion = clave_valor.nro_clasificacion
      inner join tipos_datos on tipos_datos.nro_tipo_dato = clave_valor.nro_tipo_dato
      where 
        clave_valor.nro_hotel = @nro_hotel
      order by
        nro_orden
    ';
    $ClaveValorInfo->agregarParametros('nro_hotel', $datos_recibidos['nro_hotel']);
    $respuestaClaveValor = $ClaveValorInfo->ejecutar();
    // print_r($respuestaClaveValor);
    if ($respuestaClaveValor['resultado'] == ACEPTAR and $respuestaClaveValor['hayDatos']) {
      // $HotelInfo->ver_SQL = 1;
      $HotelInfo->sql = 'select * from hoteles where nro_hotel = @nro_hotel';
      $HotelInfo->agregarParametros('nro_hotel', $datos_recibidos['nro_hotel']);
      $respuestaHotel = $HotelInfo->ejecutar();
      if ($respuestaHotel['resultado'] == ACEPTAR and $respuestaHotel['hayDatos']) {
        $respuestaClaveValor['hotel'] = $respuestaHotel['datos'];
      }
    }

  }
  
  echo funcRespuesta($respuestaClaveValor);

?>
