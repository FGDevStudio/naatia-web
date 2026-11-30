# Sistema de diseño de Naatia

Sistema visual del sitio comercial de Naatia y de sus seis demostraciones. Los valores viven en código: `app/tokens.css` (escala y colores de Naatia), `app/base.css` (reglas base) y `app/demostraciones/demos.css` (paletas de cada demo). Este documento explica las decisiones; si difiere del código, manda el código.

## 1. Dirección artística

**Idea:** la marca sale del logotipo original. Fondo obsidiana, tinta color cantera y un único acento jade, como la figura de piedra tallada y los circuitos turquesa del logo. Editorial y sobria: tipografía grande, filetes finos en lugar de tarjetas, y la oferta (el precio) como cifra protagonista.

- **Forma de la página:** *Stat-Led* (sorteo Hallmark `4f45ce`): el precio de entrada, $3,490 MXN + IVA, es la cifra del hero; todo lo demás lo sostiene.
- **Firma visual:** el precio a escala gráfica junto a capturas reales de las demostraciones en escritorio y celular.
- **Postura de color:** *drenched* (la superficie es la marca) con una banda clara color cantera para la sección más densa, precios.
- **Qué evita:** degradados morados, glassmorphism, tarjetas dentro de tarjetas, iconos de emoji, ventanas de navegador dibujadas, etiquetas en mayúsculas espaciadas, cifras y testimonios inventados.

## 2. Color (OKLCH)

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-paper` | `oklch(16.5% 0.012 190)` | Fondo obsidiana |
| `--color-paper-2` | `oklch(13.5% 0.01 190)` | Bandas profundas (mantenimiento, cierre) |
| `--color-paper-3` | `oklch(21% 0.014 190)` | Pozos (vista previa del mensaje, avisos) |
| `--color-ink` | `oklch(93% 0.024 85)` | Titulares y texto fuerte |
| `--color-ink-2` | `oklch(85% 0.022 85)` | Texto corrido |
| `--color-muted` | `oklch(73% 0.02 85)` | Etiquetas y pies de foto |
| `--color-rule` | `oklch(31% 0.016 190)` | Filetes |
| `--color-stone` | `oklch(77% 0.055 80)` | Cifras grandes (precio del hero, numerales del proceso) |
| `--color-accent` | `oklch(75% 0.11 178)` | Jade: botón primario, foco, filete principal |
| `--color-accent-2` | `oklch(82% 0.1 178)` | Hover del primario |
| `--color-accent-deep` | `oklch(43% 0.08 182)` | Jade sobre cantera (contraste AA) |
| `--color-cantera` / `-2` | `oklch(91% …)` / `oklch(87% …)` | Banda de precios y columna recomendada |
| `--color-cantera-ink` / `-muted` / `-rule` | | Texto y filetes sobre cantera |

Reglas: el acento es una señal (menos del 5 % de la pantalla); nunca blanco ni negro puros; el texto gris nunca va sobre superficies de color.

## 3. Tipografía

- **Display:** Gloock 400 (Google Fonts), alto contraste, sin sintetizar negritas. Titulares en minúscula de oración, `text-wrap: balance`.
- **Texto:** Hanken Grotesk 400 y 600. Cuerpo a 17 px, interlineado 1.55.
- **Cifras:** `lining-nums tabular-nums` en precios y tablas.
- **Escala** (`tokens.css`): display 44 a 84 px, display-s 36 a 60 px, sección 32 a 56 px, título 20 a 26 px, lead 18 a 22 px, cuerpo 16 a 17 px, etiqueta 14 px.
- Etiquetas, encabezados de tabla y navegación: fuente de texto, un paso menor, sin mayúsculas espaciadas.

## 4. Espacio, bordes y sombras

- Espaciado en pasos de 4 px: `--space-2xs` 4 · `xs` 8 · `sm` 12 · `md` 16 · `lg` 24 · `xl` 40 · `2xl` 64 · `3xl` 96 · `4xl` 144.
- Secciones separadas por 120 px (80 en tableta, 56 en celular) y un filete.
- Contenedor de 1440 px centrado; márgenes de 64 / 24 / 16 px.
- Radios: 2 px en pozos, 10 px en capturas, píldora en botones. Sin sombras de elevación: la profundidad es un cambio de papel.

## 5. Componentes

| Componente | Archivo | Notas |
| --- | --- | --- |
| Cabecera (masthead) | `components/Header.tsx` | Logo + navegación + "Cotizar". En móvil, menú desplegable con Escape y foco de regreso; sin JS el menú queda visible. |
| Pie (columnas índice) | `components/Footer.tsx` | Servicios, navegación, contacto, legal y créditos de fotos. |
| Enlace de contacto | `components/ContactLink.tsx` | Arma el mensaje, añade la referencia UTM y registra `contact_click`. Úsalo para cualquier botón de WhatsApp/Instagram. |
| Cotizador | `components/QuoteForm.tsx` | Paquete → mensaje visible → abre WhatsApp o Instagram. No recopila datos personales. |
| Índice de demos | `components/DemoIndex.tsx` | Adaptado del componente *Project Index* de 21st.dev, sin framer-motion. |
| Botón flotante | `components/WhatsAppFloat.tsx` | Solo aparece con un número válido. |
| Aviso de medición | `components/Analytics.tsx` | Solo aparece si hay IDs de GA o Pixel; nada se carga sin aceptar. |
| Marco de demo | `components/demos/DemoShell.tsx` | Aviso de demo ficticia, llamada a contratar y créditos. |
| Acción ilustrativa | `components/demos/DemoAction.tsx` | Botón que no envía nada y lo dice. |

**Botones** (ocho estados): primario jade relleno, secundario con contorno jade; hover aclara, active baja 1 px, foco con anillo de 2 px sin animación, deshabilitado con relleno, tinta y cursor propios. Altura 46 a 52 px.

## 6. Movimiento

- Solo `transform` y `opacity`. Curvas `--ease-out` (llegadas), duraciones 120 / 220 / 420 ms.
- Una entrada en el hero (las capturas suben 12 px); el índice de demos cruza la vista previa por opacidad; el `+` de la FAQ gira 45°.
- Todo se desactiva con `prefers-reduced-motion: reduce`; el contenido es visible sin JavaScript.

## 7. Responsive

- Diseño mobile-first verificado a 375, 390, 768, 1024 y 1440 px.
- Bajo 60rem: todo a una columna, el menú se pliega, la vista previa fija del portafolio se sustituye por una captura en cada fila, la tabla comparativa se desplaza horizontalmente dentro de su región (con foco de teclado).
- `overflow-x: clip` en `html` y `body`; pistas de rejilla con `minmax(0, 1fr)`.

## 8. Accesibilidad

- Objetivo WCAG 2.2 AA: contraste 4.5:1 en texto (los colores se eligieron en OKLCH y se verificaron con el linter de Hallmark y Lighthouse).
- Enlace "Ir al contenido", `:focus-visible` en todo control, objetivos de 44 px, `aria-expanded` en el menú, pestañas con flechas en el menú del restaurante, tablas con `caption` y `th scope`.

## 9. Demostraciones

Cada demo tiene su propia paleta declarada como tokens en `:root` (`--dental-*`, `--build-*`, `--ledger-*`, `--estate-*`, `--garage-*`, `--comal-*`) y su par tipográfico:

| Demo | Tipografía | Paleta | Hero |
| --- | --- | --- | --- |
| Clínica dental | Castoro + Figtree | porcelana y verde mar | Split con foto en arco |
| Constructora | Antonio + Archivo | concreto y naranja de seguridad | Póster a sangre |
| Despacho contable | Rethink Sans + IBM Plex Sans | papel, azul marino, verde contable | Split |
| Inmobiliaria | Libre Bodoni + Karla | crema y terracota | Editorial |
| Taller automotriz | Tektur + Chivo | asfalto y amarillo señal | Split con corte diagonal |
| Restaurante | Hepta Slab + Golos Text | nixtamal, rojo chile, verde | Póster con menú por pestañas |

Para convertir una demo en un proyecto real: copiar su componente de `components/demos/`, cambiar textos y fotos, conectar `DemoAction` a `ContactLink` y quitar el aviso de `DemoShell`.
