# Alonso BarBeer Shop — sitio web demo

Sitio estático (HTML + CSS + JS, sin dependencias ni build). Se abre tal cual en cualquier hosting estático.

## Estructura
- `index.html` — estructura de las secciones (header, hero, marquee, historia, ritual, servicios, galería, equipo, reservas, reseñas, ubicación, footer).
- `config.js` — **SITE_CONFIG**: nombre, WhatsApp, Instagram, mapa, horarios, servicios y precios, equipo, galería, reseñas, frases del marquee. Es el único archivo que hay que tocar para cambiar datos.
- `styles.css` — identidad visual (negro, dorado y burdeos; tipografías Big Shoulders Display, Cormorant Garamond y Manrope).
- `app.js` — lógica: menú, animaciones, galería/lightbox, formulario y enlace de WhatsApp, escenas fijadas por scroll, partículas WebGL.
- `assets/photos` — fotos reales del local entregadas por el cliente (hero, historia, experiencia, galería, equipo).

## Datos pendientes de validar (en config.js)
- `whatsapp.number`: 593992601467, número oficial confirmado por el negocio.
- `hours`: horario de alonsobs.com; Google Maps muestra otro. Al confirmarlo poner `confirmed: true`.
- `team`: vacío hasta tener nombres y fotos reales.
- `reviews.google`: vacío; pegar reseñas reales copiadas de Google (nombre, estrellas, texto).
- "Corte y perfilado" ($7) está publicado así en su web pero parece inconsistente.

## Cambiar fotos de la galería

## Probar en local
`python3 -m http.server 8080` dentro de la carpeta y abrir http://localhost:8080

## Desplegar
- **Netlify (más fácil):** entra a app.netlify.com/drop y arrastra la carpeta `web`. Listo; luego puedes conectar el dominio.
- **Vercel:** `npx vercel` dentro de la carpeta (framework: Other, sin build command, output: `.`).
- **GitHub Pages:** sube la carpeta a un repositorio, Settings → Pages → Deploy from branch → `main` / root.
- **Dominio propio (alonsobs.com):** apunta el DNS al hosting elegido (Netlify/Vercel dan los registros exactos).
