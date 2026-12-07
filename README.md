# SYSTEM REDGPS — sitio web

Sitio de **systemred.com.co**: Next.js 16 + React 19 + TypeScript + Tailwind CSS 4 + Motion.
Se compila como sitio **100 % estático** (carpeta `out/`): funciona en Hostinger sin PHP, sin base de datos y sin plugins.

## Verlo en Visual Studio Code

**Requisito (una sola vez):** Node.js 20 o superior (<https://nodejs.org>, versión LTS). Compruébalo en una terminal con `node -v`.

1. En VS Code: **Archivo → Abrir carpeta…** y elige `D:\TRABAJO\SYSTEMREDGPS WEB`.
2. Abre la terminal integrada: **Terminal → Nueva terminal** (o `` Ctrl+` ``).
3. Solo la primera vez, o si borras `node_modules`, instala las dependencias:
   ```powershell
   npm install
   ```
4. Inicia el servidor de desarrollo:
   ```powershell
   npm run dev
   ```
5. Abre <http://localhost:3000> en el navegador (`Ctrl+clic` sobre el enlace que aparece en la terminal).
   Al guardar un archivo, la página se actualiza sola.
6. Para detenerlo: haz clic en la terminal y pulsa `Ctrl+C`.

**Ver la versión final (la que se sube a Hostinger):**

```powershell
npm run build
npm start
```

`npm start` muestra la dirección local (normalmente <http://localhost:3000>) donde se sirve la carpeta `out/`.

> Si PowerShell muestra *"la ejecución de scripts está deshabilitada"* al usar `npm`, cambia la terminal de VS Code a
> **Command Prompt** (flecha ˅ junto al **+** de la terminal) o ejecuta una vez
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo en <http://localhost:3000> |
| `npm run build` | Compila el sitio estático en `out/` |
| `npm start` | Sirve `out/` para revisar la versión final |
| `npm run lint` | Revisión de tipos (TypeScript) |
| `npm test` | Pruebas del asistente TrackBot |
| `npm run package` | Compila y crea `systemredgps-hostinger.zip` para subir a Hostinger (requiere Python 3) |

## Publicar en Hostinger

1. `npm run package` → genera **`systemredgps-hostinger.zip`** (contenido de `out/` + `.htaccess`).
2. hPanel → **Sitios web → Administrar → Administrador de archivos** → carpeta `public_html/`.
3. Haz una copia de seguridad de lo que haya hoy en el hosting y retira esos archivos de `public_html/`.
4. Sube el ZIP a `public_html/` y usa **Extraer**. `index.html` debe quedar directamente en `public_html/`.
5. Purga la caché de LiteSpeed / CDN en hPanel.

El `.htaccess` incluido fuerza HTTPS, añade cabeceras de seguridad y caché, define la página 404 y redirige (301) las
direcciones antiguas del dominio (`/about/`, `/portfolio/`, `/blog/`, `/contact/`, `/p/`…) a las nuevas, para no perder
posicionamiento en buscadores.

## Publicar en GitHub Pages

Cada `push` a `main` compila y publica el sitio con [.github/workflows/pages.yml](.github/workflows/pages.yml)
en <https://zannianmantilla.github.io/SYSTEMREDGPS/>. El flujo define `NEXT_PUBLIC_BASE_PATH=/SYSTEMREDGPS`
para que enlaces e imágenes funcionen bajo esa subcarpeta. Usa `asset("/images/…")` para cualquier imagen nueva.

## Configuración opcional (`.env.local`)

Copia `.env.example` como `.env.local` y ajusta. Después de cambiar algo, vuelve a ejecutar `npm run build`.

| Variable | Uso | Valor por defecto |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canónica, sitemap y Open Graph | `https://systemred.com.co` |
| `NEXT_PUBLIC_PLATFORM_URL` | Botón **Plataforma** del encabezado | `https://users.sysgpslocation.com/login` |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Servicio que recibe el formulario de contacto (POST JSON: Formspree, Getform, webhook propio…) | Vacío: el formulario arma el mensaje y lo abre en WhatsApp |
| `NEXT_PUBLIC_CERT_API_URL` | API de certificados por NIT | `https://api.systemred.com.co/api` |

## Editar contenido

- **Textos y datos** (servicios, módulos, planes, testimonios, contacto, política de datos): [lib/site.ts](lib/site.ts).
- **Imágenes**: carpeta [public/images](public/images). Para reemplazar una, guarda el archivo nuevo con el mismo nombre
  (preferiblemente en WebP y con un ancho de ≤ 1200 px).
- **Logotipo**: [public/images/logo-wide.webp](public/images/logo-wide.webp) (360 px, fondo transparente). Favicon: `app/icon.png` y `app/apple-icon.png`.

## Estructura

```
app/                      Páginas (una carpeta = una URL)
  page.tsx                Inicio
  nosotros/ servicios/ certificados/ planes/ politicas-de-privacidad/ contacto/
  layout.tsx              Fuentes, metadatos, encabezado, pie, pantalla de carga
  template.tsx            Transición entre páginas
  sitemap.ts robots.ts not-found.tsx
components/
  Header.tsx Footer.tsx   Navegación (menú móvil), pie y botones flotantes (WhatsApp con su logotipo y Redes Sociales)
  Hero.tsx                Portada con consola de rastreo animada
  sections.tsx            Secciones reutilizables (cifras, servicios, módulos, ventajas, planes, app, contacto)
  Testimonials.tsx        Carrusel de testimonios
  ContactForm.tsx         Formulario y mapa bajo demanda
  CertificateSearch.tsx   Consulta de certificados por NIT
  motion.tsx              Animaciones reutilizables
  sound.tsx               Efectos de sonido
lib/site.ts               Contenido y configuración
public/                   Imágenes y .htaccess
scripts/                  Paso posterior a la compilación y empaquetado para Hostinger
```

## Estructura de la web

Inspirada en la arquitectura de plataformas de gestión de flotas (Samsara, Geotab, Motive, Verizon Connect, Webfleet…),
con la identidad de SYSTEM REDGPS (logo, rojo `#E63020`, azul `#264A98`, Poppins/Raleway):

- **Encabezado:** barra superior con soporte 24/7, Certificados, Políticas e *Ingresar a la plataforma*; menú con desplegables
  **Soluciones** e **Industrias** (miniaturas fotográficas), botones *Plataforma* y *Solicitar demo*.
- **Botón flotante de WhatsApp** con el logotipo oficial (`components/WhatsAppIcon.tsx`) y botón de Redes Sociales.
- **Inicio:** portada → franja de clientes → plataforma por pestañas → cifras → soluciones con fotos → industrias →
  módulos de software → ventajas → testimonios → planes → llamado a la acción → contacto.
- **Servicios:** cada servicio en filas alternas foto/texto, con el plan desde el que está disponible.
- Secciones de contenido en tono claro alternadas con bandas oscuras (clase `.theme-light` en `app/globals.css`).
- Se redujo el uso de iconos: servicios, industrias y menús usan fotografías; módulos y ventajas usan numeración.

## Fotografías

Las fotos de `public/images/fotos/` provienen de [Unsplash](https://unsplash.com) y se usan bajo la
[Licencia de Unsplash](https://unsplash.com/license) (uso comercial gratuito, sin atribución obligatoria).
Origen de cada una, por si se requiere reemplazarlas:

| Archivo | Foto en Unsplash |
|---|---|
| `rastreo.webp` | <https://unsplash.com/photos/lZZ_yiDelrA> |
| `flotas.webp` | <https://unsplash.com/photos/bUnsDLFRNWc> |
| `camaras.webp` | <https://unsplash.com/photos/dV4iz3ZS_vg> |
| `combustible.webp` | <https://unsplash.com/photos/-9xiA-vhcwk> |
| `geocercas.webp` | <https://unsplash.com/photos/yrRJ_FM1hHU> |
| `pasajeros.webp` | <https://unsplash.com/photos/1hiZzmBpoAA> |
| `frio.webp` | <https://unsplash.com/photos/OtbeW0R6RFo> |
| `cargaseca.webp` | <https://unsplash.com/photos/e3Lb6KlDXgw> |
| `bus.webp` | <https://unsplash.com/photos/SYrUEo-r8x8> |
| `maquinaria.webp` | <https://unsplash.com/photos/2isns0tfDos> |
| `animal.webp` | <https://unsplash.com/photos/eohDtrmqFXA> |

Las demás imágenes (`hero.webp`, `equipo.webp`, `conductor.webp`, `tecnico.webp`, `app-movil.webp`, logos de clientes) son de la empresa.
Para cambiar una foto, reemplaza el archivo con el mismo nombre (WebP, ≤ 1400 px) o edita la ruta en [lib/site.ts](lib/site.ts).

## TrackBot (asistente virtual)

Personaje TrackBot (`public/images/trackbot.webp` y `trackbot-face.webp`) con lanzador flotante abajo a la izquierda,
burbuja de saludo (una vez por sesión, a los 5 s) y ventana de chat.

- Guía al usuario por la web y responde sobre servicios, módulos (PESV, RNDC, API…), planes, certificados, acceso a la
  plataforma, contacto, soporte, industrias, clientes, empresa, privacidad y redes sociales.
- Botones rápidos y acciones: lleva a la sección correspondiente, abre la plataforma o un WhatsApp con el mensaje listo.
- Si no entiende una pregunta, ofrece un asesor por WhatsApp con la pregunta ya escrita.
- **No usa IA ni servidor**: responde con reglas y solo con datos reales de [lib/site.ts](lib/site.ts), así funciona en el
  hosting estático, sin costos y sin inventar información.
- Para agregar o ajustar respuestas: [lib/trackbot.ts](lib/trackbot.ts) (cada intención tiene palabras clave y su respuesta).
  Después ejecuta `npm test` para comprobar que las preguntas de ejemplo siguen funcionando.

## Animaciones y sonido

- Animaciones de entrada, contadores, parallax, transiciones entre páginas, menú animado y barra de progreso.
  Se respeta la preferencia del sistema **"reducir movimiento"**.
- Efectos de sonido generados en el navegador (sin archivos de audio), **siempre activos**: suenan al hacer clic en enlaces,
  botones y menús, al enviar formularios y al cambiar de página. Nunca suenan al cargar la página, porque los navegadores solo
  permiten audio después de una interacción. Para silenciar un elemento concreto: atributo `data-sfx="none"`.

## Pendientes conocidos

- El formulario de contacto envía por WhatsApp hasta que se configure `NEXT_PUBLIC_FORM_ENDPOINT`.
- La descarga de certificados en PDF no se probó con un NIT real.
- No se incluye analítica (Google Analytics u otra); si se agrega, debe ir acompañada de un aviso de cookies.
