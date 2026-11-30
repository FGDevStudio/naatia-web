# Alojamiento comercial de Naatia

## Situación actual

- El proyecto de Vercel `naatia-web` está en un equipo **Hobby**. Sus condiciones lo limitan a uso personal y no comercial, así que **no debe servir el sitio de producción de Naatia**. Se usa solo para vistas previas de ramas.
- Esta rama no cambia DNS, dominios, planes ni equipos. Nada se migra sin autorización del propietario.

## Estrategia propuesta: exportación estática en Cloudflare Pages

El sitio ya se compila como **exportación estática** (`output: "export"` en `next.config.ts`):

```bash
npm ci
npm run build   # genera la carpeta out/
```

`out/` contiene HTML, CSS, JS, imágenes y `sitemap.xml`/`robots.txt`. No hay funciones de servidor, base de datos ni API.

### Compatibilidad revisada

| Elemento | Antes | Ahora |
| --- | --- | --- |
| `app/api/cotizacion` | Ruta POST que siempre respondía 503 (formulario desactivado) | Eliminada: no tenía función. El contacto va por WhatsApp/Instagram. |
| Redirecciones de URL antiguas | `redirects()` en `next.config.ts` (no funciona en exportación) | `public/_redirects` (Cloudflare) y `vercel.json` (vistas previas) |
| Encabezados de seguridad | `vercel.json` | `public/_headers` (Cloudflare) y `vercel.json` |
| Optimización de imágenes de Next | `next/image` con servidor | Imágenes WebP ya optimizadas y `images.unoptimized` |
| Fuentes | `next/font/google` | Se autoalojan en la compilación; sin peticiones a Google en el navegador |

### Pasos cuando el propietario lo autorice

1. Crear un proyecto en Cloudflare Pages conectado a `FGDevStudio/naatia-web` (plan gratuito, que permite uso comercial según sus condiciones vigentes; confirmarlo al contratar).
2. Configuración de compilación: comando `npm run build`, directorio de salida `out`, Node 20 o superior.
3. Variables de entorno (ver abajo).
4. Probar la URL `*.pages.dev`: rutas, redirecciones, botones de contacto.
5. Solo entonces, y con autorización explícita, apuntar el dominio `naatia.com.mx` (DNS) a Cloudflare Pages.

Alternativa equivalente: Vercel **Pro** (de pago, requiere aprobar el costo) u otro alojamiento estático con uso comercial.

## Variables de entorno

| Variable | Obligatoria | Formato | Efecto |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_NAATIA_WHATSAPP` | No (recomendada) | `52` + 10 dígitos, p. ej. `52XXXXXXXXXX` | Activa WhatsApp en todos los botones y el botón flotante. Sin ella, todo apunta a Instagram @naatiamx. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | No | `G-XXXXXXX` | Activa GA4, solo tras aceptar el aviso de medición. |
| `NEXT_PUBLIC_META_PIXEL_ID` | No | Solo dígitos | Activa Meta Pixel, solo tras aceptar el aviso de medición. |

Son variables `NEXT_PUBLIC_*`: se incrustan en la compilación. Después de cambiarlas hay que volver a compilar y publicar. No son secretas, pero nunca deben inventarse.

## Seguimiento de campañas

- Los parámetros `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` y `utm_term` se guardan durante la sesión del navegador.
- Al abrir WhatsApp, el mensaje termina con una referencia corta, p. ej. `(Ref: instagram/lanzamiento)`, para saber de qué anuncio llegó el contacto.
- Cada clic de contacto dispara el evento `contact_click` (GA4/dataLayer) y `ContactClick` (Pixel) con `placement`, `channel`, `package` y `demo`. Es una **intención de contacto**, nunca una venta.
- Ejemplo de URL para anuncios: `https://www.naatia.com.mx/?utm_source=instagram&utm_medium=paid&utm_campaign=lanzamiento`.

## Antes de activar formularios

No hay formulario que recopile datos. Para activarlo se necesita: aviso de privacidad completo (responsable, domicilio, correo ARCO, encargados, plazos), un proveedor real de recepción aprobado por el propietario y una prueba de extremo a extremo. Como el sitio es estático, el formulario requeriría un servicio externo (p. ej. un endpoint de Cloudflare Pages Functions o un proveedor de formularios), que se cotiza y aprueba por separado.
