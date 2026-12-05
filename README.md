# Invitación digital de boda premium · MSTech Digital

Demostración para el Salón La Ezcondida. Sitio estático: HTML5, CSS3 y JavaScript puro, sin backend, sin base de datos y sin dependencias.

## Estructura

```
index.html            Estructura (orden de las secciones)
config.js             ← TODO lo personalizable
assets/css/styles.css Diseño
assets/js/app.js      Lógica (sobre, música, cuenta regresiva, galería, confirmación)
assets/fonts/         Tipografías locales (licencia SIL OFL)
assets/audio/         Música original
assets/img/           Favicon e imágenes locales
vercel.json           Caché para Vercel
.htaccess             Caché y compresión para Hostinger (Apache)
```

## Crear una nueva invitación

Edita solo `config.js`:

| Qué cambiar | Clave |
|---|---|
| Nombres e iniciales del sello | `novios` |
| Fecha y hora (cuenta regresiva) | `fecha`, `fechaTexto`, `fechaCorta` |
| Colores (incluido el color de la cera) | `colores` |
| Foto principal | `portada.foto` |
| Historia y galería | `historia.capitulos`, `galeria` |
| Ceremonia y recepción (+ Google Maps) | `ceremonia`, `recepcion` |
| Itinerario | `itinerario` (iconos: church, glasses, rings, dinner, music, moon, clock) |
| Código de vestimenta | `vestimenta` |
| Mesa de regalos | `regalos` |
| WhatsApp para confirmar | `rsvp.whatsapp` (ej. `5213312345678`) |
| Música | `musica.archivo` |

- Si un bloque queda vacío, su sección se oculta automáticamente.
- Para reordenar o quitar secciones, mueve o borra la línea `<section ... data-section="...">` en `index.html`.
- Con `demo: false` desaparece la etiqueta de demostración.

### Fotografías

Las fotos de la demo son de Unsplash (licencia de Unsplash, uso comercial permitido) y se sirven optimizadas desde su CDN (WebP/AVIF y varios tamaños automáticos).
Para un cliente real, coloca sus fotos en `assets/img/` (recomendado: WebP, 1600 px de lado mayor, calidad 75–80) y usa la ruta en `config.js`, por ejemplo `"assets/img/portada.webp"`.
Si una foto no carga, se muestra un fondo elegante con las iniciales en su lugar.

### Ubicación del Salón La Ezcondida

La dirección oficial no está incluida. `recepcion.mapa` abre por ahora una búsqueda en Google Maps; reemplázala por el enlace oficial (Google Maps → Compartir → Copiar enlace) cuando se confirme.

### Confirmación por WhatsApp

El invitado llena nombre, asistencia, acompañantes y mensaje; se genera un mensaje ordenado y se abre WhatsApp.
Con `rsvp.whatsapp` vacío (modo demo) no se envía a ningún número: WhatsApp pide elegir el contacto.

### Música

`assets/audio/promesa.mp3` es una pieza original para piano compuesta y sintetizada para MSTech Digital, sin muestras de terceros, así que se puede usar libremente. Suena al abrir el sobre (los navegadores exigen ese toque del usuario) y se puede pausar con el botón superior.

## Publicar

**Vercel:** arrastra la carpeta a vercel.com/new, o ejecuta `npx vercel` dentro de ella. No requiere compilación (Framework: *Other*).
**Hostinger:** sube el contenido de la carpeta a `public_html` desde el Administrador de archivos.

Para probar en tu equipo, abre la carpeta con un servidor local (por ejemplo `npx serve .`).

---
Diseñado y desarrollado por **MSTech Digital** · https://mstech-digital.com
