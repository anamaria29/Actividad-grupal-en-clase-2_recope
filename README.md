# Fuel CR - Parte 1

Aplicación web desarrollada con React para comprobar la conexión con el API público oficial de RECOPE y mostrar el estado de esa consulta.

Esta primera etapa no busca construir un comparador de precios completo. Su objetivo es validar una integración mantenible: consultar el API, gestionar carga y errores, y visualizar los datos recibidos en formato JSON.

## Tecnologías

- React 19
- Vite
- JavaScript (ES Modules)
- Axios
- TailwindCSS
- React Hooks
- Lucide React

## API consumida

Fuel CR consulta el API público oficial de RECOPE para obtener los precios al consumidor:

```text
GET https://api.recope.go.cr/ventas/precio/consumidor
```

La respuesta contiene un arreglo JSON de productos, con datos como:

```json
{
  "nomprod": "GASOLINA SUPER ( SUPERIOR )",
  "preciototal": "756.0000",
  "impuesto": "269.5000",
  "fechaupd": "2026/07/20"
}
```

> El API oficial no expone encabezados CORS para solicitudes directas desde el navegador. Por ese motivo, durante desarrollo Vite utiliza un proxy local: la aplicación solicita `/api/recope/ventas/precio/consumidor` y Vite reenvía internamente la consulta a `https://api.recope.go.cr`.

## Ejecutar el proyecto

```bash
npm install
npm run dev
```

Abre la URL mostrada por Vite, normalmente `http://localhost:5173`.

Para generar la compilación de producción:

```bash
npm run build
```

## Estructura del proyecto

```text
src/
├── assets/       # Recursos estáticos del proyecto
├── components/   # Componentes de presentación reutilizables
├── constants/    # Constantes, rutas y configuración del API
├── hooks/        # Hooks personalizados de React
├── pages/        # Páginas y composición de la interfaz
├── services/     # Cliente HTTP y servicios de acceso a datos
└── utils/        # Funciones reutilizables de formato
```

### Archivos principales

| Archivo | Responsabilidad |
| --- | --- |
| `src/constants/api.js` | Define la URL oficial del API, el proxy local y la ruta del recurso de precios. |
| `src/services/apiClient.js` | Configura la instancia única de Axios: timeout, encabezados y URL base del proxy. |
| `src/services/recopeService.js` | Ejecuta `getFuelPrices()`, mide el tiempo de respuesta y devuelve datos más metadatos de la consulta. |
| `src/hooks/useFuelPrices.js` | Controla `loading`, `error`, `data` y la función `fetchPrices()` para reintentar. |
| `src/pages/FuelPage.jsx` | Coordina la pantalla: muestra carga, éxito o error según el estado del hook. |
| `src/components/` | Contiene componentes pequeños de UI: `Navbar`, `Loader`, `ApiStatus`, `ConnectionCard`, `JsonViewer` y `Footer`. |
| `vite.config.js` | Define el proxy de desarrollo necesario para conectar con RECOPE sin errores CORS. |

## Flujo de la conexión

```text
FuelPage
  ↓
useFuelPrices
  ↓
recopeService.getFuelPrices()
  ↓
apiClient (Axios)
  ↓
Proxy de Vite en desarrollo
  ↓
API pública de RECOPE
```

Cuando la respuesta es exitosa, la aplicación muestra el endpoint consultado, fecha y hora, tiempo de respuesta, código HTTP, cantidad de registros y el JSON original. Si falla, muestra el mensaje, el código HTTP disponible y un botón para reintentar.

## Principios SOLID aplicados

- **Single Responsibility:** cada archivo y componente tiene una responsabilidad puntual. Por ejemplo, `Loader` solo muestra carga y `recopeService` solo consulta RECOPE.
- **Open/Closed:** los nuevos endpoints se pueden agregar en la capa de servicios y constantes sin modificar componentes visuales.
- **Liskov Substitution:** los componentes visuales están desacoplados del transporte HTTP y se pueden reutilizar con datos compatibles.
- **Interface Segregation:** los componentes reciben únicamente las props necesarias para renderizarse.
- **Dependency Inversion:** los componentes no importan Axios. La dependencia sigue `página → hook → servicio → cliente HTTP → API`.

## Verificación manual

1. Ejecuta `npm run dev`.
2. Espera el spinner de conexión.
3. Confirma que aparece la tarjeta verde con código HTTP `200`.
4. Selecciona **Ver respuesta JSON** para inspeccionar los datos recibidos.
5. En las herramientas del navegador, revisa la consola: debe aparecer el endpoint, la fecha y el tiempo de respuesta registrados por la aplicación.
