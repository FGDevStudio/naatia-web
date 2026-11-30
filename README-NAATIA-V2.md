# Naatia — sitio comercial

Sitio de ventas de Naatia (Next.js 16, React 19, TypeScript, Tailwind 4) exportado como sitio estático. **Ninguna rama se publica en producción sin aprobación del propietario.** Proyecto autorizado: `FGDevStudio/naatia-web` y el proyecto de Vercel `naatia-web` (solo vistas previas).

## Qué contiene

- Portada comercial: hero con precio de entrada, beneficios, portafolio de seis demostraciones, precios con IVA, proceso, mantenimiento opcional y servicios adicionales, preguntas frecuentes y cotizador por WhatsApp/Instagram.
- Precios oficiales centralizados en `lib/site.ts` (Esencial $3,490, Profesional $5,990, E-commerce desde $12,990, Care $399/mes, Plus $799/mes, más IVA). Página, FAQ, términos, metadatos y datos estructurados leen de ahí.
- Seis demostraciones navegables y ficticias en `/demostraciones/{clinica-dental, constructora, despacho-contable, inmobiliaria, taller-automotriz, restaurante}`. No reciben citas, pedidos ni pagos.
- Fotografías de Wikimedia Commons (CC0, CC BY, CC BY-SA) en `public/photos`, con crédito en cada página donde aparecen. Capturas reales de las demos en `public/capturas`.
- Sistema de diseño: `DESIGN.md`. Alojamiento, variables y UTM: `docs/ALOJAMIENTO-COMERCIAL.md`.
- Los archivos HTML antiguos de la raíz (`index.html`, `servicios.html`, etc.) no se publican; se conservan como historial. Sus URL redirigen a la portada.

## Comandos

```bash
npm install
npm run typecheck
npm run build      # exporta a out/
npm run dev
```

## Reglas comerciales que el código respeta

- No se inventan números de WhatsApp, testimonios, clientes, métricas ni datos fiscales.
- Mientras `NEXT_PUBLIC_NAATIA_WHATSAPP` no tenga un número válido, todo contacto va a Instagram @naatiamx.
- No hay formularios que recopilen datos personales ni etiquetas publicitarias sin consentimiento.
- Un clic de contacto se mide como intención, nunca como venta.
- Dominio y alojamiento de pago se cobran aparte; el dominio queda a nombre del cliente.
