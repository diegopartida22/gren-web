# Encargo: sitio web nuevo para Gren

## Cómo abrir la conversación

**Si el otro chat puede leer esta carpeta** (otra sesión de Claude Code aquí
mismo), mándale sólo esto:

> Vas a construir desde cero el sitio de Gren, una empresa de recolección de
> residuos para empresas en Guadalajara. El encargo completo está en
> `PROMPT.md`, en esta carpeta: léelo entero antes de escribir una sola línea
> de código, y con especial atención la sección "Lo que NO quiero" — hubo dos
> intentos previos que rechacé porque se pasaron de diseñados, y no quiero un
> tercero. La carpeta ya trae las fotos, el `package.json` y `node_modules`;
> falta todo lo demás, empezando por los archivos de configuración.
>
> No construyas todavía. Primero propónme, en texto: la estructura de la
> portada sección por sección, la paleta y la tipografía, y una idea del hero.
> Espera mi visto bueno antes de tocar el código.

**Si es un chat que no ve archivos** (claude.ai, ChatGPT), pégale ese mismo
párrafo cambiando "está en `PROMPT.md`" por "es el que va abajo", y enseguida
todo lo que sigue después de la línea.

## Cómo llevar la conversación después

1. **No lo dejes construir de un jalón.** Pídele la portada primero, revísala
   en el navegador, y hasta que te guste el tono que siga con lo demás. Los
   dos intentos anteriores fallaron porque se entregaron completos.
2. **Si la primera propuesta se ve rara, córtalo de inmediato** con algo como:
   *"esto se ve experimental, quiero algo más normal y más claro; piensa en el
   sitio de una empresa de servicios, no en un portafolio"*. Cuesta menos
   corregir en la propuesta que con el sitio ya hecho.
3. **Al final exígele la revisión**: que corra `npm run build`, que abra el
   sitio en teléfono y escritorio, que llene el formulario de principio a fin
   y que te diga explícitamente qué probó y qué no.

---


## El encargo

Necesito el sitio web de **Gren**, una empresa de Guadalajara que recolecta
residuos no peligrosos para empresas, escuelas, oficinas y condominios. Su
sitio actual es <https://gren.com.mx> — WordPress viejo, una sola página,
lento y desordenado. Quiero uno nuevo, hecho desde cero.

El proyecto se llama **gren**.

## Cómo lo quiero: simple, amigable y moderno

Esas tres palabras son el encargo entero, así que aterrizo qué significan:

- **Simple.** Pocas secciones, cada una con una idea. Que se entienda de un
  vistazo qué hace la empresa, dónde da servicio y cómo contratarla. Si una
  sección no ayuda a decidir, sobra.
- **Amigable.** Claro y cercano. Fondo claro, mucho aire, tipografía grande y
  legible, botones evidentes, lenguaje normal. Que dé confianza, como un
  servicio que contratas por teléfono sin miedo.
- **Moderno** quiere decir *bien terminado*, no experimental: espaciado
  consistente, tipografía cuidada, animaciones suaves y **todo funcionando**.
  No quiere decir vanguardista.

### Lo que NO quiero (esto es importante: ya se intentó y no me gustó)

Hubo dos intentos previos y los dos se pasaron de diseñados. Evita:

- Estética de "consola industrial" o panel de instrumentos: fondos casi
  negros, retículas técnicas, líneas de barrido, etiquetas tipo código.
- Titulares enormes en mayúsculas con tipografía condensada.
- Calculadoras, simuladores o instrumentos interactivos en la portada.
- Scroll horizontal con secciones ancladas (scroll-jacking) o secciones que
  se quedan fijas mientras el contenido corre de lado.
- Formularios con estética de terminal, rieles laterales de progreso,
  diagramas esquemáticos, marquesinas de texto corriendo.
- Copy grandilocuente o de agencia.

Ante la duda entre algo llamativo y algo claro, escoge claro.

### Referencia de tono visual

Fondo blanco o hueso; **verde de marca como acento** (el logo es verde), no
como fondo grande; una sans legible y neutra (Inter, Geist o Instrument Sans
están bien); esquinas ligeramente redondeadas; sombras discretas; fotos
grandes y reales de la operación. Piensa en el sitio de una empresa de
servicios que se ve cara y ordenada, no en un portafolio creativo.

## Stack

- **Next.js (App Router) + TypeScript + Tailwind CSS v4.**
- Animación: **Framer Motion** (o GSAP si lo prefieres), usada con mesura.
  - Entradas: aparecer + subir 12–20 px, 300–450 ms, easing suave, una sola
    vez, escalonadas cuando son listas.
  - Hover y foco: transiciones de 150–250 ms.
  - Scroll suave nativo (`scroll-behavior: smooth`); **no** hace falta Lenis.
  - Respeta `prefers-reduced-motion`: sin movimiento, contenido completo.
  - Ninguna animación debe retrasar la lectura ni bloquear el scroll.
- Sin dependencias exóticas. Sin librerías de UI pesadas.

## Estructura del sitio

1. **Portada** con: hero (frase clara + botón de cotizar + foto real),
   servicios, cómo funciona en 3–4 pasos, materiales que compran, municipios
   donde dan servicio, por qué Gren (3 razones), preguntas frecuentes y
   formulario de contacto.
2. **Una página por municipio** (cinco), para que las busque Google:
   `/recoleccion-de-residuos-en-guadalajara`, `...-zapopan`,
   `...-tlaquepaque`, `...-tlajomulco`, `...-el-salto`.
3. **Aviso de privacidad** y **Términos y condiciones** (hoy no los tienen y
   por ley mexicana el aviso es obligatorio).
4. **Ruta de API** que reciba el formulario y lo mande por correo.

Header pegado arriba con logo, navegación y un botón de "Cotizar"; menú
hamburguesa en teléfono. Pie con contacto, municipios y enlaces legales.

## Contenido real (no inventes datos)

**Contacto**

| | |
|---|---|
| Nombre | Gren |
| Lema | Hablamos verde |
| Teléfono | (33) 2014 8531 — **enlaza como `tel:+523320148531`**, con lada de país: el sitio actual la omite y por eso no marca desde celular |
| WhatsApp | +52 1 33 3716 4664 (es un número distinto al de arriba, así viene en su sitio) |
| Correo | contacto@gren.com.mx |
| Domicilio | Otranto 2030, Col. Italia Providencia, Guadalajara, Jalisco, 44648 |
| Redes | Tienen iconos de Instagram y Facebook que no llevan a ningún lado. Déjalos fuera hasta que el cliente dé las URLs reales |

**Servicios**

- Recolección de residuos no peligrosos, en ruta fija con día y hora
  acordados.
- Disposición final en centros autorizados, con respaldo documental.
- Contenedores y tambos **en comodato**: prestados sin costo mientras dure el
  contrato. No se compran ni se rentan (es su mejor argumento de venta).
- Destrucción de archivo muerto y fiscal confidencial.
- Compra de materiales valorizables: se pesan en cada pasada y el monto se
  aplica como bonificación en la factura.
- Asesoría ambiental: separación en piso y los papeles que pide la autoridad.

**Materiales que compran:** cartón, chatarra, plástico, papel y archivo,
playo y bolsa, tarimas de madera.

**Municipios:** Guadalajara, Zapopan, Tlaquepaque, Tlajomulco de Zúñiga y
El Salto (zona metropolitana de Guadalajara).

**Lo que NO manejan:** residuos peligrosos ni biológico-infecciosos.

**Preguntas frecuentes** (cubre al menos estas): en qué municipios dan
servicio; qué residuos no recolectan; si tienen permisos (dicen tener
licencia ambiental de la SEMADET — pídele al cliente el número para poderlo
citar); si los contenedores se compran o se rentan; cómo pagan los
materiales; qué tan separado tiene que estar el material; con qué frecuencia
pasan.

**Voz del texto:** español de México, directo y sin adornos. "Pasamos el día
acordado", no "brindamos soluciones integrales de gestión". Nada de "líderes
en el sector".

## Formulario de contacto

Es lo más importante de la página: de ahí salen los clientes.

- **En pasos cortos** (3 o 4 pantallas), no un muro de campos. Las primeras
  pantallas se contestan tocando opciones; escribir sólo al final.
- Qué preguntar: qué necesita, giro del negocio, municipio, frecuencia
  estimada, qué materiales separa, y al final empresa, nombre, teléfono,
  correo (opcional) y un comentario.
- Validación por paso, amable, y sólo después de intentar avanzar: nada de
  marcar en rojo lo que la persona todavía no llena.
- Casilla de aceptación del aviso de privacidad, con enlace.
- Barra de progreso simple y posibilidad de regresar sin perder lo escrito.
- **Servidor:** una ruta de API que valide de nuevo todo (no confíes en el
  navegador), con campo trampa oculto contra robots y un límite de envíos por
  IP. Que mande el correo con Resend si hay llave configurada, y que si no
  hay llave **no truene**: que acepte el envío y ofrezca WhatsApp con el
  mensaje ya armado.
- Pantalla final de confirmación clara, con teléfono y WhatsApp a la vista.

## Legales

Escribe los dos documentos completos, en español y aterrizados a esta
empresa (no plantillas genéricas):

- **Aviso de privacidad** conforme a la LFPDPPP: quién es el responsable, qué
  datos se recaban y para qué, si hay transferencias, derechos ARCO y cómo
  ejercerlos, uso de cookies, cómo se avisan los cambios.
- **Términos y condiciones** del uso del sitio y de la relación de servicio.

Deja marcado con un comentario lo que el cliente tiene que confirmar (a quién
nombra responsable de datos personales, el número de licencia SEMADET).

## Calidad — esto es lo que más me importa

Nada de esto es opcional:

- `npm run build` sin errores ni advertencias, y TypeScript y ESLint limpios.
- **Cero scroll horizontal** entre 360 px y 1920 px de ancho. Revísalo.
- Sin errores en la consola del navegador.
- Todos los enlaces llevan a algún lado; nada de `href="#"` de relleno.
- Teclado: se puede recorrer y usar todo, con foco visible.
- Imágenes con `alt`, `next/image`, y tamaños correctos.
- Accesible: contraste suficiente, jerarquía de encabezados correcta, el
  formulario con etiquetas de verdad.
- SEO básico bien hecho: `metadata` por página, Open Graph, `sitemap.xml`,
  `robots.txt`, datos estructurados de negocio local (LocalBusiness) y una
  URL por municipio con contenido propio, no copiado entre ellas.
- Rápido: que la portada cargue ligera y sin saltos de maquetación.

**Verifica antes de decirme que está listo.** Corre el build, abre la página
en escritorio y en teléfono, llena el formulario de principio a fin y
recorre todas las rutas. Si algo no lo probaste, dímelo.

## Lo que ya hay en la carpeta

- `public/img/` — fotos ya recortadas y en WebP, de dominio público o CC0
  (`hero.webp`, `contenedor.webp` y una por material: `m-carton.webp`,
  `m-chatarra.webp`, `m-plastico.webp`, `m-papel.webp`, `m-playo.webp`,
  `m-tarimas.webp`), más el logo (`logo.png`) y el favicon (`fv.png`).
  Úsalas o consigue mejores, pero que se vean reales y consistentes entre sí.
- `scripts/` — utilidades que bajan fotos de Wikimedia Commons y las
  recortan/exportan, por si quieres traer otras.
- `package.json` y `node_modules` ya instalados (Next, Tailwind, TypeScript).
  Faltan los archivos de configuración: créalos.

## Cómo quiero que trabajes

1. Si algo del encargo no te queda claro, **pregúntame antes de escribir
   código** — sobre todo la dirección visual.
2. Propón primero la estructura de la portada y una idea breve del hero;
   espera mi visto bueno antes de construir todo.
3. Código comentado en español, explicando el porqué de las decisiones que no
   se ven, no lo que ya dice la línea de código.
4. Enséñame capturas o una vista previa para que la vea antes de darla por
   terminada.
