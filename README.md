# WebCheckIn

Sistema de **pre-check-in web para hotelería**: el huésped recibe un link con su código de reserva, completa un formulario de pre-check-in (datos personales, acompañantes, firma, etc.) y la información queda registrada para agilizar el check-in en recepción.

## Estructura del repositorio

| Carpeta | Descripción |
|---|---|
| `webCheckIn/` | Frontend SPA — **Quasar 2 / Vue 3** (Vuex, Vue Router) |
| `webcheckin_srv/` | Backend API — **PHP + MySQL** (mysqli) |
| `creadores/` | Versiones anteriores del proyecto (build estático del frontend y servidor v1/test). Solo histórico, no se usa en producción. |

## Frontend (`webCheckIn/`)

### Stack
- Quasar v2 (Vue 3), Vuex 4, Vue Router 4
- `js-md5` (autenticación de envío de emails), `mjml` (plantillas de correo), `jspdf-new` (PDFs)

### Rutas principales
| Ruta | Descripción |
|---|---|
| `/formulario-pre-checkin/:hotel/:reserva/:accion` | Formulario público de pre-check-in (v1) |
| `/formulario-pre-checkin-2/:hotel/:reserva/:accion/:nro_reserva` | Formulario público de pre-check-in (v2) |
| `/formulario-enviado` | Confirmación de envío |
| `/login` | Login de administración |
| `/` (protegido) | Panel de administración |
| `/INFO*` y `/ABM*` | Listados (INFO) y CRUD (ABM) de Hoteles, TiposDatos, ClavesValores y Clasificaciones |

### Desarrollo
```bash
cd webCheckIn
npm install
quasar dev        # http://localhost:8080
```

### Build de producción
```bash
npm run build:prod   # PUBLIC_PATH=/hoteleria/webCheckIn/webCheckIn/
```

### Configuración de entorno
La URL del backend se define en `src/store/module-example/getters.js` según `MODO_LICENCIA` (`state.js`):
- **test**: `https://test.creadoresdesoft.com.ar/hoteleria/webCheckIn/webcheckin_srv/`
- **prod**: `https://cdshoteles.creadoresdesoft.com.ar/hoteleria/webCheckIn/webcheckin_srv/`

## Backend (`webcheckin_srv/`)

API PHP plana que responde JSON. Cada recurso tiene dos grupos de endpoints:
- **`ABM*.php`** — Alta/Baja/Modificación (CRUD). Reciben `accion` (`ingresar`, `modificar`, `eliminar`, `inicializar`...) y `datos` por POST.
- **`INFO*.php`** — Consultas / listados.

### Endpoints
- `INFOCheckIn.php` / `ABMCheckIn.php` — pre-check-ins (el registro guarda todo el formulario en un campo `json`)
- `INFOHoteles.php` / `ABMHoteles.php` — hoteles
- `INFOTiposDatos.php` / `ABMTiposDatos.php` — tipos de datos
- `INFOClavesValores.php` / `ABMClavesValores.php` — claves/valores configurables
- `INFOClasificaciones.php` / `ABMClasificaciones.php` — clasificaciones
- `INFOLogin.php` — autenticación de administradores
- `ABMGenerico.php` / `INFOGenerico.php` — genéricos

### Infraestructura interna
- `clase_conectar_bd.php` — conexión MySQL y transacciones
- `clase_abm.php` / `clase_info.php` — clases base CRUD/consulta
- `utilidades.php` — helpers (respuesta JSON, sanitización, sesión)
- `constantes.php` — constantes de acciones y estados

### Base de datos
- Nombre: `web_checkin`
- Servidor/credenciales definidos en `clase_conectar_bd.php`

## Servicios externos
- **Email**: `https://www.creadoresdesoft.com.ar/emailServer/enviarEmail.php` (autenticado con MD5)
- **Logos de hoteles**: `https://www.creadoresdesoft.com.ar/logos/hotel{nro_hotel}.png`
- **Plantillas de correo**: generadas con MJML en `webCheckIn/src/mjml/`

## Entorno de desarrollo local
El proyecto está preparado para correr sobre **XAMPP** (`htdocs/`), con Apache sirviendo el build del frontend y el backend PHP.

---

## ⚠️ Advertencias de seguridad

1. **Credenciales hardcodeadas en el código** — `webcheckin_srv/clase_conectar_bd.php` y `webcheckin_srv/conectar.php` contienen usuarios y contraseñas de MySQL en texto plano (incluida la de root). `conectar.php` es un archivo de debug que expone credenciales por GET. **Pendiente**: mover a variables de entorno / config excluido del repo.
2. **Credenciales de email** en `webCheckIn/src/store/module-example/state.js` (usuario y pass del servidor de emails, visibles en el bundle).
