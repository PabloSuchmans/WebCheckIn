# AGENTS.md — WebCheckIn (Keha / Karu)

## Qué es
Pre-check-in web para hotelería: el huésped entra con un link (hotel/reserva/acción), completa datos personales, acompañantes y documentación, y el hotel recibe el formulario por mail. Panel admin para Hoteles, TiposDatos, ClavesValores y Clasificaciones.

## Repositorio y estructura
- Repo: `https://github.com/PabloSuchmans/WebCheckIn.git` (único repo para front + back).
- Remoto: `origin/main` (upstream). Trabajo local en rama `felipe` creada desde `main`; no pushear a `main`.
- `webCheckIn/` — frontend SPA: Quasar v2 / Vue 3 / Vuex 4 / Vue Router 4, JavaScript puro (sin TS). `@quasar/app` v3 (webpack).
- `webcheckin_srv/` — backend PHP plano + MySQL (mysqli). Un archivo por endpoint.
- `creadores/` — builds/versiones históricas (front estático y servidor viejo). NO se usa en producción, no tocar.

## Comandos
```bash
cd webCheckIn
npm install
npx quasar dev        # http://localhost:8080
npm run lint          # ESLint (correr antes de commit)
npm run build:prod    # PUBLIC_PATH=/hoteleria/webCheckIn/webCheckIn/
npm run build:test    # mismo PUBLIC_PATH (solo cambia MODO_LICENCIA en state.js)
```
Backend: `php -l <archivo.php>` para validar sintaxis. Sin tests automatizados.

## Entornos / URLs
- `webCheckIn/src/store/module-example/state.js`: `MODO_LICENCIA` (`prod` / `test`), `version` (WCI YYYYMMDD.N), `emailAuth` (usuario/pass email server).
- `getters.js` `urlWs`:
  - prod: `https://cdshoteles.creadoresdesoft.com.ar/hoteleria/webCheckIn/webcheckin_srv/`
  - test: `https://test.creadoresdesoft.com.ar/hoteleria/webCheckIn/webcheckin_srv/`
- `pedirDatos.js`: `funcEjecutar(endpoint, body)` hace POST JSON a `urlWs + endpoint + '.php'`; parsea `clase_error` (`TAuthentication`, `ETimeOut`, `TLoginNeeded`, `TAppTimeOut`).
- Email server: `https://www.creadoresdesoft.com.ar/emailServer/enviarEmail.php?slug=md5(user+pass)` (FormData con `data` JSON + `archivos[]`). Plantilla front: `src/mjml/mail-pre-checkin.mjml/.html`; el front manda `templateParams.name = 'templates/webCheckin/mail-pre-checkin.html'`.
- Logos hoteles: `https://www.creadoresdesoft.com.ar/logos/hotel{nro_hotel}.png`.

## Rutas front
- Públicas (sin auth): `/formulario-pre-checkin/:hotel/:reserva/:accion` (v1), `/formulario-pre-checkin-2/:hotel/:reserva/:accion/:nro_reserva` (v2, la actual), `/formulario-enviado`.
- Admin (`meta.requiresAuth`, cookie `webCheckIn-autenticado`): `/` (Index), `/INFOHoteles`, `/ABMHoteles/:accion/:RegistroBuscado`, `/INFOTiposDatos`, `/ABMTiposDatos/...`, `/INFOClavesValores`, `/ABMClavesValores/...`, `/INFOClasificaciones`, `/ABMClasificaciones/...`.
- Guard: `router/index.js` exige cookie `webCheckIn-autenticado`; `login.vue` valida solo `clave` contra `INFOLogin` (tabla `parametros`) y setea cookie 8h. Version cookie `webCheckIn-version` fuerza reload al cambiar.

## Flujo pre-check-in (v2: `formularioPreCheckin2.vue`)
1. Params de ruta se decodifican con `funcControlarCaracteresBase64` + `window.atob` (`hotel`, `reserva`, `accion`, `nro_reserva`); `accion === 'modificar'` permite editar; otro valor es solo lectura/impresión.
2. `funcCargarDatos` → `INFOCheckIn` por `nro_hotel` + `codigo_reserva` + `nro_reserva`. Si no existe: `INFOClavesValores` arma la plantilla (clasificación 1=hotel, 2=huésped, 3=acompañante; `textoEncabezadoEmail`), devuelve `hotel[0]` con `email` y `pedir_adjuntos`.
3. `ABMCheckIn` (`ingresar` / `modificar`) guarda `checkin` con `codigo_reserva`, `nro_reserva`, `nro_hotel` y `json` = POST completo (`JSON_UNESCAPED_UNICODE`). `INFOCheckIn` devuelve ese JSON decodificado (`json_decode_nice`) + array `hotel` + `numero_registro` (`nro_checkin`).
4. Mail: `funcCargarDatosEmail` arma tablas HTML (`datos_hotel`, `datos_huesped`, `datos_companion`), subject `Formulario Pre-Check In Reserva: <nro>`, `emailList.to = [hotel.email]`, `templateParams.name = templates/webCheckin/mail-pre-checkin.html`, `mostrar: true`, `enviar: true`. `envioEmail.vue` tiene un `watch` sobre `props.datosEmail`: si `enviar` dispara `enviarMail()` automáticamente. El botón "Enviar Email" queda deshabilitado si `selected_file.length === 0`; `mostrar` se activa si el hotel tiene `pedir_adjuntos === '1'`. `funcEnviarDatos` (botón "Enviar Formulario") guarda en `ABMCheckIn`, re-consulta `INFOCheckIn` y recién entonces llama `funcCargarDatosEmail`; al volver `respuestaEmail` notifica y navega a `/formulario-enviado` (no distingue error del email server).
5. `v1` (`formularioPreCheckin.vue`) es legacy; v2 es la pantalla vigente.

## Backend (`webcheckin_srv/`)
- Endpoints: `INFOCheckIn.php` / `ABMCheckIn.php`, `INFOHoteles.php` / `ABMHoteles.php`, `INFOTiposDatos.php` / `ABMTiposDatos.php`, `INFOClavesValores.php` / `ABMClavesValores.php`, `INFOClasificaciones.php` / `ABMClasificaciones.php`, `INFOLogin.php`, `ABMGenerico.php` / `INFOGenerico.php`.
- Convenciones: `obtenerDatosPOST()` lee `php://input` JSON (con `FORMATO_CADENA` devuelve string crudo); `funcRespuesta()` = `json_encode(..., JSON_UNESCAPED_UNICODE)`; constantes de acciones/resultados en `constantes.php` (`INGRESAR`, `MODIFICAR`, `ACEPTAR`...). `ABMC` (clase_abm.php) genérico con `nombre_tabla` / `clave_unica`; `Info` (clase_info.php) consultas con `agregarParametros` (OJO: interpola, no escapa). `utilidades.php` manda headers CORS y `funcConexionPermitida()` siempre TRUE.
- `clase_conectar_bd.php`: conexión mysqli a base `web_checkin`; credenciales hardcodeadas; `comenzar_transaccion`/`commit`/`rollback`; `funcGuardarRegistroHistorial` tiene `exit;` al inicio (no usar).

## Seguridad (pendiente / no empeorar)
- Credenciales MySQL hardcodeadas en `webcheckin_srv/clase_conectar_bd.php` y `conectar.php`; `conectar.php` es debug y expone datos por GET.
- Credenciales de email en `webCheckIn/src/store/module-example/state.js` (van al bundle).
- Backend sin autenticación/sesión real: todos los endpoints son públicos por POST; login admin valida una única `clave` de `parametros`.
- No copiar secretos en documentación, commits ni prompts a modelos free.

## Aprendizajes
### 23/12 — envío de mail pre-check-in
- Hotel 109 (Termas Guaychu): `pedir_adjuntos = '0'`. En el flujo existente (`funcBuscarInfoCheckIn` con `hayDatos`) no se leía `pedir_adjuntos`, quedaba `datosEmail.mostrar = true` y el botón "Enviar Formulario" deshabilitado hasta subir archivo. Fix: `funcConfigurarHotel` centraliza `emailHotel`/`pedir_adjuntos`/`mostrar` en ambos flujos y `funcCargarDatosEmail` ya no fuerza `mostrar: true`.
- `envioEmail.vue` emitía `habilitaEnvio=false` si no había archivos aunque `mostrar` fuera false; ahora el watch lee `[datosEmail.mostrar, selectedFile.length]` con `immediate`. `enviarMail` propaga `respuestaEmail` en error de red/destinatario.
- `funcRespuestaEmail` antes mostraba éxito y navegaba a `/formulario-enviado` aunque el emailServer devolviera `Cancelar`; ahora distingue respuesta y muestra error.
- Email server de prueba OK con plantilla `templates/webCheckin/mail-pre-checkin.html` y `emailAuth` de `state.js`; responde `{"resultado":"Aceptar","mensaje":"Email enviado"}`.
- `envioEmail.vue` `ocultarEnviar=true` en ambos formularios: solo envía mediante el watch al guardar el formulario, no hay botón manual visible.
