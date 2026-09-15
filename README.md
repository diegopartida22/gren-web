# Gren — propuesta de sitio

Rediseño de [gren.com.mx](https://gren.com.mx) como landing única en Next.js.
Maqueta para presentarle al cliente: todo el contenido sale de su sitio actual,
salvo lo que está marcado abajo como pendiente de confirmar.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # salida 100% estática
```

## Qué encontramos en el sitio actual

| | |
|---|---|
| Stack | WordPress 7.1 + Elementor 3.34 + Slider Revolution + Yoast |
| Páginas indexables | **1** (todo el sitio es una sola URL) |
| Scripts en el home | 51 |
| Imágenes | PNG de 100–200 KB donde un WebP pesa 10–25 KB |

### Hallazgos que conviene contarle al cliente

1. **El sitio está comprometido con spam SEO.** El `post-sitemap.xml` lista dos
   entradas que no son suyas y responden 200:
   - `gren.com.mx/kmspico-descarga-mega/` — "Activa Windows y Office 2025"
   - `gren.com.mx/telegram-porno-espanol/` — contenido adulto

   Es inyección típica de WordPress desactualizado. Está indexándose bajo su
   dominio y le puede costar posicionamiento y reputación. Requiere limpieza del
   WordPress, no sólo un sitio nuevo.
2. **El teléfono no marca desde celular.** El enlace es `tel:+3320148531`, sin
   lada de país. Debe ser `tel:+523320148531`.
3. **Hay dos números distintos.** La página muestra (33) 2014 8531 pero su botón
   de WhatsApp (`wa.link/aptinl`) va al (33) 3716 4664. Confirmar cuál es cuál.
4. **Los iconos de Instagram y Facebook no llevan a ningún lado** — están en el
   header y el pie sin `href`.
5. **El contenedor de la foto trae rotulados dos teléfonos viejos**
   (3126 6488 / 3280 2580). Aquí se retocaron para la maqueta; lo ideal es una
   foto nueva.
6. **Queda una entrada "hola-mundo"** (el post de ejemplo de WordPress).
7. El `sitemap_index.xml` declara URLs en `http://` aunque el sitio sirve en
   `https://`.

## Qué cambió en la propuesta

**Público.** El cliente real es un jefe de planta, un comprador o un administrador
de condominio. Esa gente no quiere un slider: quiere saber qué cuesta, si tienes
permisos y qué tan rápido llegas. Por eso no hay animaciones decorativas — sólo
respuestas a lo que la persona hace (abrir el menú, abrir una pregunta, mover la
calculadora) y todo respeta `prefers-reduced-motion`.

**El argumento de venta subió al hero.** En el sitio actual, "te pagamos tus
residuos y se bonifica en tu factura" está hasta abajo, en texto corrido. Es lo
único que los distingue de cualquier camión de basura, así que ahora es el primer
objeto de la página: una factura interactiva con la resta servicio − bonificación.

**Estructura:** titular → factura interactiva → servicios → materiales que compran
→ sectores y zonas → proceso de alta → preguntas → cotización.

**Diseño.** Paleta sacada de su propio logotipo (verde `#11BC00`, gris cálido
`#ADA097`) más el grafito de sus contenedores. Tipografía Archivo en un solo
familia variable, usando el eje de ancho para los titulares.

## SEO

- `<title>`, meta description, canonical, OG y Twitter card por `metadata` de Next.
- Imagen OG generada en `src/app/opengraph-image.tsx`.
- JSON-LD en `src/components/DatosEstructurados.tsx`: `LocalBusiness` +
  `Organization` con `areaServed` por municipio, `OfferCatalog` de los 6
  servicios, `makesOffer` de los 6 materiales, `WebSite` y `FAQPage` con las 7
  preguntas.
- `robots.txt` y `sitemap.xml` generados (`src/app/robots.ts`, `sitemap.ts`).
- Un solo `h1`, 8 `h2`, jerarquía limpia, `alt` en todas las imágenes.

**Siguiente paso de SEO (no incluido):** el mayor margen está en abrir páginas por
municipio (`/recoleccion-de-basura-en-zapopan`, `/…-tlaquepaque`, …) y por
material (`/compra-de-carton-guadalajara`). Hoy el negocio compite por todo el
AMG desde una sola URL.

## Pendientes antes de publicar

| Qué | Dónde |
|---|---|
| Tabulador real de precios (los de la calculadora son ilustrativos) | `src/components/Calculadora.tsx` |
| Confirmar teléfono y WhatsApp | `src/lib/site.ts` |
| URLs reales de Instagram y Facebook | `src/lib/site.ts` → `social` |
| Fotos propias en buena resolución (las actuales vienen del sitio viejo, 295×332) | `public/img/` |
| Número de licencia SEMADET, si lo quieren mostrar | `src/app/page.tsx` |
| Endpoint del formulario | hoy arma el mensaje y abre WhatsApp o correo, sin backend |

## Estructura

```
src/
  app/
    layout.tsx             metadata, fuente, viewport
    page.tsx               la landing completa
    opengraph-image.tsx    imagen OG generada
    robots.ts  sitemap.ts
    globals.css            tokens de color y tipografía
  components/
    Header.tsx             nav sticky + menú móvil
    Calculadora.tsx        la factura interactiva del hero
    Cotizador.tsx          formulario → WhatsApp o correo
    DatosEstructurados.tsx JSON-LD
  lib/
    site.ts                datos de contacto, zonas, materiales
    contenido.ts           servicios y preguntas (compartido con el JSON-LD)
```
