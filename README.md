# Slotcars Landing

Landing page de Slotcars: pistas de autos a control remoto para eventos.

Stack: Astro, GSAP, Lenis.

## Comandos

| Comando | Acción |
|---|---|
| `npm install` | Instala dependencias |
| `npm run dev` | Servidor de desarrollo en http://localhost:4321 |
| `npm run build` | Genera el sitio estático en `dist/` |
| `npm run preview` | Sirve el build localmente |
| `npm run compress-videos` | Comprime los videos nuevos de `public/videos/` y genera sus invertidos |

## Estructura

- `src/layouts/Base.astro`: HTML base.
- `src/pages/index.astro`: la home (hero, secciones con parallax y overlay de contacto). Sus animaciones GSAP/Lenis están en el `<script>` de la misma página.
- `src/components/`: `Nav`, `Footer` y `CalendarModal`.
- `src/components/sections/Contact.astro`: sección de contacto.
- `src/assets/boceto/`: imágenes de la home.
- `public/boceto/`: video de la home.
- `public/`: archivos estáticos (imágenes, favicon, robots.txt).

## Variables de entorno

Copiar `.env.example` a `.env`. No subir `.env` al repo.
