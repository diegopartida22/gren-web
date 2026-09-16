# Sitio de Gren

Sitio de [Gren](https://gren.com.mx), empresa de recolección de residuos no
peligrosos para empresas, escuelas, oficinas y condominios en Guadalajara y su
zona metropolitana.

## Cómo correrlo

```bash
npm install
npm run dev        # http://localhost:3000
```

Otros comandos:

```bash
npm run build      # build de producción (corre TypeScript)
npm run start      # sirve el build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

## Cómo está armado

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4. Casi todo son Server
Components; sólo hay tres islas de cliente: el encabezado, el formulario y el
que dispara las animaciones.

```
app/                 rutas (portada, 5 municipios, legales, API, sitemap, robots)
componentes/         secciones y piezas de interfaz
contenido/sitio.ts   TODO el texto y los datos de contacto editables
contenido/municipios.ts  el contenido propio de cada página de municipio
lib/cotizacion.ts    opciones y validación del formulario (la usan cliente y servidor)
public/img/          fotos
```

**Para cambiar textos, teléfonos o datos de la empresa no hace falta tocar un
componente: todo vive en `contenido/`.**

## El formulario

Cuatro pasos. Se valida en el navegador para ser amable y otra vez en
`app/api/cotizacion/route.ts` porque cualquiera puede mandar un POST a mano.
Trae campo trampa contra robots y un límite de 5 envíos por IP por hora.

Si hay `RESEND_API_KEY` manda el correo. **Si no la hay, no falla**: acepta la
solicitud y ofrece WhatsApp con el resumen ya escrito. Ver `.env.example`.

## Antes de publicar

Lee [PENDIENTES.md](PENDIENTES.md). Hay datos que faltan confirmar con el
cliente, empezando por el folio de la licencia de la SEMADET, que hoy es un
número inventado.
