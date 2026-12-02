# Huella Canina — Escuela de Adiestramiento Canino

Sitio web multipágina, responsive y profesional para **Huella Canina**, una escuela de adiestramiento canino en Madrid. El proyecto está construido con **HTML5, CSS3 y JavaScript vanilla**, sin frameworks ni dependencias de terceros, priorizando rendimiento, accesibilidad, mantenimiento y una experiencia de usuario cálida y clara.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](#tecnologías-utilizadas)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](#tecnologías-utilizadas)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=111)](#tecnologías-utilizadas)
[![Responsive](https://img.shields.io/badge/Responsive-320px%20--%201920px-2A9D8F)](#responsive)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-17383C?logo=github&logoColor=white)](#despliegue)

> Demo: **https://jon-torlen.github.io/huella-canina/**

## Vista previa

| Escritorio | Móvil |
|---|---|
| ![Vista escritorio de Huella Canina](docs/screenshots/home-desktop.jpg) | ![Vista móvil de Huella Canina](docs/screenshots/home-mobile.jpg) |

| Servicios | Contacto / Reserva |
|---|---|
| ![Página de servicios](docs/screenshots/servicios-desktop.jpg) | ![Página de contacto y reserva](docs/screenshots/contacto-desktop.jpg) |

## ¿Para quién va dirigido?

Este proyecto está pensado para:

- **Escuelas de adiestramiento canino** que necesitan presentar sus programas, metodología e instalaciones con confianza.
- **Negocios locales de servicios para mascotas** que quieren captar reservas desde la web.
- **Emprendedores y pymes** que buscan una landing multipágina rápida, clara y fácil de mantener.
- **Diseñadores/desarrolladores front-end** que quieran una base sólida en HTML/CSS/JS puro, con componentes reales y buenas prácticas.

## Objetivos del proyecto

- Comunicar una marca cercana, profesional y orientada al bienestar animal.
- Mostrar los servicios y planes de forma clara, con CTA hacia la reserva.
- Facilitar el contacto con un formulario validado y preparado para integración real.
- Ofrecer una experiencia responsive impecable en móvil, tablet y escritorio.
- Mantener un código limpio, modular y sin dependencias innecesarias.

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| **HTML5** | Estructura semántica, landmarks, formularios accesibles y metadatos SEO/Open Graph. |
| **CSS3** | Sistema visual con variables CSS, Grid/Flexbox, componentes reutilizables, animaciones suaves y responsive. |
| **JavaScript (ES6+)** | Menú móvil, slider de testimonios, filtros, lightbox, acordeón FAQ, búsqueda de blog, newsletter y validación de formularios. |
| **Google Fonts** | Tipografías `Fredoka` (titulares) y `DM Sans` (cuerpo). |
| **Unsplash** | Imágenes de alta calidad con licencia libre para la demo. |
| **OpenStreetMap** | Mapa embebido en la página de contacto, sin API key. |
| **GitHub Pages** | Despliegue estático del sitio. |

## Funcionalidades principales

- **Multipágina**: Inicio, Servicios, Instalaciones, Blog, Detalle de artículo, Contacto y 404.
- **Diseño responsive**: probado desde `320px` hasta `1920px`.
- **Navegación accesible**: skip link, `aria-*`, foco visible, menú móvil con Escape/backdrop.
- **CTA de reserva**: todos los botones de agendar/inscribirse dirigen al formulario con preselección de curso por `?curso=`.
- **Formulario operativo**:
  - Validación en tiempo real.
  - Campos para tutor, mascota, curso, fecha y mensaje.
  - Resumen de confirmación en pantalla.
  - Respaldo en `localStorage`.
  - Endpoint configurable para Formspree, EmailJS o backend propio.
- **Componentes interactivos**: carrusel de testimonios, galería con filtros y lightbox, tabs, acordeón FAQ, buscador de blog.
- **SEO base**: metadatos por página, Open Graph, Twitter Card, canonical, sitemap, robots y manifest.
- **Legal**: política de privacidad y aviso legal incluidos en la página de contacto.

## Estructura del proyecto

```text
huella-canina/
├── assets/
│   └── img/
│       ├── favicon.svg
│       ├── jt-logo.jpg
│       ├── logo-paw.svg
│       └── placeholder.svg
├── css/
│   ├── variables.css      # Tokens de diseño
│   ├── styles.css         # Componentes y layout
│   └── responsive.css     # Breakpoints y ajustes responsive
├── docs/
│   └── screenshots/       # Capturas para el README
├── js/
│   ├── main.js            # Interacciones generales
│   ├── slider.js          # Carrusel de testimonios
│   └── form.js            # Validación y envío del formulario
├── 404.html
├── blog-detalle.html
├── blog.html
├── contacto.html
├── index.html
├── instalaciones.html
├── servicios.html
├── robots.txt
├── site.webmanifest
└── sitemap.xml
```

## Instalación y uso local

No requiere instalación de dependencias.

1. Clona el repositorio:

```bash
git clone https://github.com/jon-torlen/huella-canina.git
cd huella-canina
```

2. Levanta un servidor local (recomendado):

```bash
# Python
python -m http.server 8080

# o Node
npx serve .
```

3. Abre en el navegador:

```text
http://localhost:8080
```

> También puedes abrir `index.html` directamente, pero un servidor local es recomendable para probar el comportamiento completo.

## Configurar el formulario de reservas

Por defecto, el formulario funciona en **modo simulación**: valida los datos, muestra el resumen y guarda un respaldo en `localStorage`.

Para conectarlo a un servicio real, edita `js/form.js`:

```js
const FORM_ENDPOINT = 'https://formspree.io/f/tu-id';
```

Opciones disponibles:

- Definir `FORM_ENDPOINT` en `js/form.js`.
- Definir `window.HUELLACANINA_FORM_ENDPOINT` antes de cargar `js/form.js`.
- Añadir `data-endpoint="https://..."` al `<form data-reserva-form>`.

## Responsive

El diseño se adaptó y verificó para los siguientes anchos:

- `320px` — móvil pequeño
- `375px / 390px / 414px` — móvil
- `768px` — tablet
- `1024px / 1280px` — escritorio
- `1440px / 1920px` — escritorio amplio

## Despliegue

El proyecto es 100% estático, ideal para **GitHub Pages**.

1. Sube el repositorio a GitHub.
2. En GitHub: **Settings → Pages**.
3. Selecciona la rama `main` y la carpeta `/root`.
4. Guarda y espera la publicación.

URL esperada:

```text
https://jon-torlen.github.io/huella-canina/
```

## Personalización rápida

- **Colores y tipografía**: `css/variables.css`
- **Componentes/estilos**: `css/styles.css`
- **Responsive**: `css/responsive.css`
- **Interacciones**: `js/main.js` y `js/slider.js`
- **Formulario**: `js/form.js`
- **Contenido**: archivos `.html`

## Créditos

- **Diseño y desarrollo**: [Jonathan Toro](https://jon-torlen.github.io/)
- **Imágenes demo**: [Unsplash](https://unsplash.com/)
- **Mapa**: [OpenStreetMap](https://www.openstreetmap.org/)
- **Tipografías**: [Google Fonts](https://fonts.google.com/)

## Licencia

Este proyecto se publica como demostración/portafolio. Puedes adaptarlo para tus propios proyectos; revisa la licencia de las imágenes o recursos externos que sustituyas o mantengas.
