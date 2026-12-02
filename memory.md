# memory.md — Gestor de estado y cambios

> Registro vivo del proyecto. **Leer antes de trabajar. Actualizar después de cada módulo.**
> Última actualización: 2026-12-02

---

## 1. Identidad del proyecto

| Campo | Valor |
| --- | --- |
| Nombre | **Huella Canina** |
| Tipo | Escuela de adiestramiento canino y cuidado de mascotas |
| Idioma | Español (España) |
| Stack | HTML5 + CSS3 + JavaScript Vanilla (ES6+) |
| Dependencias externas | Google Fonts (Fredoka + DM Sans), imágenes Unsplash, iframe OpenStreetMap |
| Frameworks | **Ninguno** |
| Licencias de terceros | **Ninguna** (sin Colorlib, sin CC BY 3.0) |

---

## 2. Árbol de archivos

```
your-pet/
├── AGENT.md
├── memory.md
├── qa.md
├── index.html
├── servicios.html
├── instalaciones.html
├── blog.html
├── blog-detalle.html
├── contacto.html
├── css/
│   ├── variables.css
│   ├── styles.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── slider.js
│   └── form.js
└── assets/
    └── img/
        ├── logo-paw.svg
        ├── favicon.svg
        └── placeholder.svg
```

---

## 3. Tokens de diseño extraídos de la referencia

Referencia analizada: plantilla de clínica veterinaria `thepetcare` (preview público).

### 3.1 Paleta original detectada
| Token | Hex | Uso original |
| --- | --- | --- |
| Accent | `#d11f5a` | Botones, hover de enlaces, títulos de sección |
| Accent hover | `#eb3773` | Capa de hover del botón |
| Ink | `#023c5a` | Titulares, párrafos, navegación |
| Top bar | `#0a6fb0` | Franja superior |
| Fondo suave | `#eef9ff` | Footer y bloques de descanso |
| Blanco | `#ffffff` | Tarjetas y cabecera |

### 3.2 Adaptación cálida y amigable (implementada)
| Token | Hex | Uso |
| --- | --- | --- |
| `--brand-500` | `#E76F51` | CTA principal, acentos, iconos |
| `--brand-600` | `#D65A3C` | Hover del CTA |
| `--brand-100` | `#FBE8E1` | Fondos de etiquetas y badges |
| `--ink-900` | `#17383C` | Titulares y footer |
| `--ink-700` | `#2E5257` | Texto de énfasis |
| `--muted` | `#5F7274` | Párrafos secundarios |
| `--teal-500` | `#2A9D8F` | Acentos secundarios, éxito |
| `--teal-100` | `#E4F3F0` | Fondos de apoyo |
| `--sand-100` | `#FFF7EF` | Fondo cálido principal |
| `--sand-200` | `#F8E8D8` | Bordes suaves / bloques |
| `--yellow-400` | `#F4B942` | Estrellas y detalles |
| `--line` | `#EADFD5` | Bordes |

### 3.3 Tipografía
- **Titulares:** `Fredoka` (Google Fonts), pesos 400–700, tracking ligeramente negativo.
- **Cuerpo:** `DM Sans` (Google Fonts), pesos 400/500/700.
- Escala fluida con `clamp()`; h1 hasta 4.2 rem, h2 ~2.75 rem.

### 3.4 Formas y ritmo
- Radio tarjetas: 18 px · Radio bloques grandes: 28–32 px · Botones: píldora (999 px).
- Secciones: `clamp(64px, 8vw, 120px)` de padding vertical.
- Contenedor: 1200 px, gutter 24 px.
- Sombras suaves de tinte verdoso, sin bordes duros.

---

## 4. Estado de páginas

| Página | Estado | Notas |
| --- | --- | --- |
| `index.html` | COMPLETADO | Hero, confianza, servicios, metodología, galería, testimonios, blog, reserva |
| `servicios.html` | COMPLETADO | Tabs de modalidad, 6 programas, planes, FAQ |
| `instalaciones.html` | COMPLETADO | Galería filtrable + lightbox, servicios de instalación |
| `blog.html` | COMPLETADO | Buscador, categorías, sidebar, 6 artículos |
| `blog-detalle.html` | COMPLETADO | Artículo completo, sidebar, relacionados, compartir |
| `contacto.html` | COMPLETADO | Formulario completo, horarios, mapa OSM, FAQ |

---

## 5. Módulos JS

| Archivo | Estado | Responsabilidad |
| --- | --- | --- |
| `js/main.js` | COMPLETADO | Menú móvil, header sticky, año dinámico, reveal, tabs, filtros, lightbox, acordeón, búsqueda blog, newsletter, back-to-top, fallback de imágenes |
| `js/slider.js` | COMPLETADO | Carrusel de testimonios (autoplay, dots, flechas, swipe, teclado, pausa) |
| `js/form.js` | COMPLETADO | Validación en vivo, resumen, localStorage, endpoint configurable, preselección por URL |

---

## 6. Registro de cambios

| # | Fecha | Modelo/Rol | Cambio | Estado |
| --- | --- | --- | --- | --- |
| 1 | 2026-12-02 | A | Análisis de la referencia y extracción de tokens | COMPLETADO |
| 2 | 2026-12-02 | A | Creación de `AGENT.md`, `memory.md`, `qa.md` | COMPLETADO |
| 3 | 2026-12-02 | A | Estructura de carpetas y assets base (logo, favicon, placeholder) | COMPLETADO |
| 4 | 2026-12-02 | B | Sistema visual: `variables.css`, `styles.css` | COMPLETADO |
| 5 | 2026-12-02 | B | Responsive 375/768/1280 en `responsive.css` | COMPLETADO |
| 6 | 2026-12-02 | A | `index.html` completo | COMPLETADO |
| 7 | 2026-12-02 | A | `servicios.html` | COMPLETADO |
| 8 | 2026-12-02 | A | `instalaciones.html` | COMPLETADO |
| 9 | 2026-12-02 | A | `blog.html` y `blog-detalle.html` | COMPLETADO |
| 10 | 2026-12-02 | A | `contacto.html` | COMPLETADO |
| 11 | 2026-12-02 | C | `main.js`, `slider.js`, `form.js` | COMPLETADO |
| 12 | 2026-12-02 | D | QA visual, funcional y responsive; correcciones | COMPLETADO |
| 13 | 2026-12-02 | D | QA final 320–1440: tabs de servicios en 2 columnas en móvil, topbar sin partir el teléfono, botones con wrap en ≤420 px y rejilla de reserva a 1 columna en tablet | COMPLETADO |
| 14 | 2026-12-02 | D | Pruebas funcionales: slider, lightbox, filtros, acordeón, buscador de blog, newsletter, formulario (vacío, válido, reset) y preselección `?curso=` | COMPLETADO |
| 15 | 2026-12-02 | D | Limpieza de capturas QA y `_tmp-contact.html`; entrega final | COMPLETADO |

---

## 7. Punto de reanudación

- **Fase actual:** ninguna (proyecto entregado).
- **Último archivo tocado:** `memory.md` (cierre).
- **Siguiente paso:** mantenimiento evolutivo. Para añadir un curso: editar el array `COURSES` de `js/form.js`, las tarjetas de `servicios.html` y las tarjetas de `index.html`.
- **Riesgos conocidos:** las imágenes son remotas (Unsplash). `main.js` aplica un placeholder local si alguna falla. El mapa es un iframe de OpenStreetMap y requiere red.
- **Bloqueos:** ninguno.

---

## 8. Convenciones

- **Clases:** BEM ligero (`hero__content`, `card--course`).
- **IDs:** kebab-case y únicos por página; los formularios usan prefijo (`res-index-*`, `res-contacto-*`).
- **Enlaces de reserva:** `#formulario-reserva` (misma página) o `contacto.html?curso=slug#formulario-reserva`.
- **Imágenes:** `loading="lazy"` salvo hero; `width`/`height` o `aspect-ratio` para evitar CLS.
- **Comentarios de control:** `<!-- SECCIÓN: nombre | estado: COMPLETADO -->`.
