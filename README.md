# Dashboard de Precios RECOPE

MVP: dashboard que consume la API pública de RECOPE (`/ventas/precio/consumidor`) y
muestra los precios actuales de combustible en tarjetas, un gráfico comparativo y
una tabla de detalle.

## Por qué hay una función serverless

La API de RECOPE no envía encabezados CORS, así que el navegador no puede leerla
directamente. `api/precios.js` es una función serverless (Node) que corre en el
servidor de Vercel, no en el navegador: hace la llamada a RECOPE del lado del
servidor (sin restricción CORS) y se la entrega al front-end en `/api/precios`,
que sí es del mismo origen que la página.

```
Navegador → /api/precios (mismo origen) → api/precios.js (Vercel) → RECOPE API
```

## Probarlo en local

Necesitás la CLI de Vercel (una sola vez):

```bash
npm install -g vercel
```

Desde esta carpeta:

```bash
vercel dev
```

Esto levanta tanto los archivos estáticos como `/api/precios` en
`http://localhost:3000`, simulando exactamente el entorno de producción.
No sirve con abrir `index.html` directamente con doble clic — necesita el
servidor de la función corriendo.

## Desplegarlo gratis

**Opción CLI (más rápida, no requiere GitHub):**

```bash
vercel
```

Seguí las instrucciones (login con GitHub/email, aceptar los valores por
defecto). Al terminar te da una URL pública tipo `https://tu-proyecto.vercel.app`.

**Opción GitHub (recomendada para el curso):**

1. Subí esta carpeta a un repositorio de GitHub.
2. Entrá a [vercel.com](https://vercel.com), iniciá sesión con GitHub (gratis, sin tarjeta).
3. "Add New Project" → importá el repositorio → Deploy (no requiere configuración adicional).
4. Cada `git push` vuelve a desplegar automáticamente.

## Estructura

| Archivo | Rol |
| --- | --- |
| `index.html` / `style.css` | Estructura y estilos del dashboard |
| `script.js` | Llama a `/api/precios`, renderiza tarjetas, gráfico y tabla |
| `api/precios.js` | Función serverless: hace el proxy hacia RECOPE del lado del servidor |

## Próximos pasos (fuera del MVP)

- Gráfico de línea con histórico del último año (requiere el archivo histórico
  de RECOPE, no disponible vía API en vivo).
- Base de datos para guardar snapshots diarios y construir histórico propio.
- Login / cuentas de usuario.
