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

**Público.** El cliente real es un jefe de planta, un comprador o un
administrador de condominio. Esa gente quiere saber qué cuesta, si tienes
permisos y qué tan rápido llegas. La página está escrita para esa junta: frases
cortas, nada de lenguaje de folleto, y cada sección responde una pregunta que
esa persona ya trae en la cabeza.

**El argumento de venta subió al hero.** En el sitio actual, "te pagamos tus
residuos y se bonifica en tu factura" está hasta abajo, en texto corrido. Es lo
único que los distingue de cualquier camión de basura, así que ahora es lo
primero que se lee y la sección que sigue no habla de otra cosa.

**La báscula, no una tabla de precios.** `src/components/Bascula.tsx` deja mover
las tres palancas reales del contrato —giro del piso, qué materiales salen, qué
tan separados salen— y devuelve una **proporción**: "35–50 % de tu servicio se
cubre con lo que hoy tiras". No hay pesos en ninguna parte y el propio
componente lo dice: el monto real sale del peso registrado en cada recolección.
Los `rinde` de cada material son pesos relativos entre sí, no tarifas.

**Estructura:** portada → el trato (la báscula) → materiales que compran →
servicios → cómo arranca → cobertura y sectores → preguntas → cotización.

### Diseño

Paleta sacada de lo que la empresa maneja, no de una plantilla: negro oliva
`#16150F` (aceite de máquina), kraft `#B8834A` como **superficie grande**, hueso
`#EFEADE` y `#E2DBC9` para el papel, y el verde `#11BC00` del logotipo reservado
sólo para señal —lo que se puede tocar y las cifras que importan. Dos fuentes
variables: **Bricolage Grotesque** para rótulos (se usa el eje `wdth` en la
animación del titular) y **Archivo** para texto.

### Animación

Toda la capa de movimiento vive en `src/components/Motor.tsx` (GSAP +
ScrollTrigger + SplitText), enganchada por atributos `data-an` para que
`page.tsx` siga siendo un componente de servidor. Lo que hace:

- el titular se arma por líneas, con el ancho de la letra abriéndose de 78 a 100;
- parallax de la foto de portada y de cada foto dentro de su panel;
- revelados por lote al entrar cada sección;
- **riel horizontal fijado**: los seis materiales se recorren de lado mientras
  se baja, con contra-parallax por panel;
- contadores que suben con formato `es-MX`.

Todo pasa por `gsap.matchMedia()`. Con `prefers-reduced-motion: reduce` el motor
limpia sus propias propiedades y el riel se vuelve un carrusel de scroll nativo
con `scroll-snap`, para que nadie se quede sin ver cuatro de los seis
materiales. Sin JavaScript la página se ve completa: los estados de partida
cuelgan de `html.js`, que sólo aparece si el script corrió.

## Fotografía

**Importante para la junta:** las fotos de materiales y la de portada son de
**Wikimedia Commons** y se trataron aquí (duotono frío, contraste, viñeta) para
que las siete se vean de la misma familia. Son libres pero **piden atribución**,
así que para producción conviene o comprar stock o —mejor— mandar a fotografiar
la operación de Gren.

| Archivo | Original en Commons | Licencia |
|---|---|---|
| `hero.webp` | *Removing box bale from machine in Walmart back room.jpg* | CC BY 2.0 |
| `m-carton.webp` | *Packaging Material.jpg* | CC BY-SA 4.0 |
| `m-chatarra.webp` | *Car parts and scrap metal piled inside a vehicle.jpg* | CC BY 2.0 |
| `m-plastico.webp` | *Bales of PET bottles closeup.jpg* | CC BY-SA 4.0 |
| `m-papel.webp` | *Shredded Paper (49818912403).jpg* | CC BY 2.0 |
| `m-playo.webp` | *Tiles and packages Antwerpen.JPG* | CC BY-SA 3.0 |
| `m-tarimas.webp` | *Wooden-pallets stacked 4.jpg* | CC0 |

Las de sectores (`s-*.webp`) y `contenedor.webp` / `tambo.webp` son del propio
sitio de Gren, reencodadas.

## SEO

- `<title>`, meta description, canonical, OG y Twitter card por `metadata` de Next.
- Imagen OG generada en `src/app/opengraph-image.tsx`.
- JSON-LD en `src/components/DatosEstructurados.tsx`: `LocalBusiness` +
  `Organization` con `areaServed` por municipio, `OfferCatalog` de los 6
  servicios, `makesOffer` de los 6 materiales, `WebSite` y `FAQPage` con las 7
  preguntas.
- `robots.txt` y `sitemap.xml` generados (`src/app/robots.ts`, `sitemap.ts`).
- Un solo `h1`, jerarquía de `h2` limpia, `alt` en todas las imágenes.

**Siguiente paso de SEO (no incluido):** el mayor margen está en abrir páginas por
municipio (`/recoleccion-de-basura-en-zapopan`, `/…-tlaquepaque`, …) y por
material (`/compra-de-carton-guadalajara`). Hoy el negocio compite por todo el
AMG desde una sola URL.

## Pendientes antes de publicar

| Qué | Dónde |
|---|---|
| Sustituir las fotos CC por stock licenciado o foto propia | `public/img/` |
| Confirmar teléfono y WhatsApp | `src/lib/site.ts` |
| URLs reales de Instagram y Facebook | `src/lib/site.ts` → `social` |
| Número de licencia SEMADET, si lo quieren mostrar | `src/app/page.tsx` |
| Endpoint del formulario | hoy arma el mensaje y abre WhatsApp o correo, sin backend |
| Publicar (Vercel) | decisión del cliente |

## Estructura

```
src/
  app/
    layout.tsx             metadata, fuentes, viewport
    page.tsx               la landing completa (server component)
    opengraph-image.tsx    imagen OG generada
    robots.ts  sitemap.ts
    globals.css            tokens de color, tipografía y texturas
  components/
    Motor.tsx              toda la capa de animación (GSAP)
    Header.tsx             nav sticky + menú móvil
    Bascula.tsx            la proporción interactiva del trato
    Boton.tsx              botón de señalética, relleno al pasar el cursor
    Cotizador.tsx          formulario → WhatsApp o correo
    DatosEstructurados.tsx JSON-LD
  lib/
    site.ts                datos de contacto, zonas, materiales
    contenido.ts           servicios, proceso, sectores y preguntas
```
