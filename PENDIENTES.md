# Pendientes antes de publicar

Cosas que necesitan confirmación del cliente. Ninguna bloquea el desarrollo,
pero **las dos primeras sí bloquean la publicación**.

## 1. Número de licencia SEMADET ⚠️

`contenido/sitio.ts` → `sitio.licenciaSemadet` trae hoy **`SEMADET-JAL-2019-04871`**,
que es un número **inventado**. gren.com.mx dice "contamos con licencia ambiental
otorgada por la SEMADET" pero no publica el folio.

Aparece en la pregunta frecuente "¿Tienen permisos?" de la portada. Citar un
folio falso de una autoridad ambiental no es un texto de relleno: hay que pedirle
el número real a Gren o quitar la mención del folio.

## 2. Responsable de datos personales ⚠️

`contenido/sitio.ts` → `sitio.datosPersonales`. Hoy dice que el responsable es
`Gren S.A. de C.V.` y que las solicitudes ARCO llegan a `contacto@gren.com.mx`,
que es el correo general.

Confirmar con el cliente:

- Si nombra responsable a la sociedad o a una persona concreta.
- Si quiere un correo aparte para solicitudes ARCO.

## 3. Redes sociales

El sitio actual tiene iconos de Instagram y Facebook que no llevan a ningún
lado. Se quedaron fuera a propósito (`sitio.redes` está vacío). Cuando el
cliente dé las URL reales, se llenan ahí y aparecen en el pie.

## 4. Fotos propias

Todas las fotos son de dominio público de Wikimedia Commons: son reales y
consistentes, pero no son de Gren. Lo ideal es cambiarlas por fotos de su
operación, sobre todo:

- La del hero.
- Más fotos como la del tambo (`public/img/tambo.webp`): es la única del sitio
  que sí es de Gren, se rescató del historial y por eso la banda de comodato
  la muestra chica, es de 414 × 432 px.
- Una de los contenedores en comodato: se buscaron en Commons y Openverse y no
  hay ninguna aprovechable (contenedores municipales europeos, o con logo de
  otra empresa encima). Por eso hoy no hay foto de contenedor en la portada.

Dos archivos quedaron sin usar y se pueden borrar:

- `public/img/contenedor.webp`: camión de caja abierta con matrícula china y
  fecha impresa en la esquina.
- `public/img/texto-paca.webp`: sobró de uno de los intentos anteriores.

(`public/img/fv.png` sí se usa: es el original del que salió `app/icon.png`,
el favicon. No lo borres.)

## 5. Dominio definitivo

`contenido/sitio.ts` → `sitio.url` apunta a `https://gren.com.mx`. De ahí salen
las URL absolutas de Open Graph y de los datos estructurados. Si el sitio se
publica primero en otro dominio, hay que cambiarlo.

## 6. Llave de Resend

Sin `RESEND_API_KEY` el formulario funciona y nadie ve un error, pero **a Gren
no le llega el correo**: la solicitud sólo queda en el registro del servidor y
la pantalla final le ofrece WhatsApp al prospecto. Ver `.env.example`.
