# qa.md — Auditoría de calidad y exactitud

Proyecto: **Huella Canina**. Ejecutar este checklist al cerrar cada módulo y completo antes de la entrega.
Marca `[x]` solo cuando el punto se haya **verificado** (no cuando "debería funcionar").

---

## 1. Fidelidad visual respecto a la referencia

- [x] Jerarquía tipográfica clara: titular display (Fredoka) + cuerpo legible (DM Sans).
- [x] Paleta cálida y amigable coherente: coral, crema, arena, verde teal y tinta profunda.
- [x] Hero de impacto con titular, subtítulo, CTA principal y prueba social.
- [x] Tarjetas redondeadas con sombra suave y radios consistentes (18–28 px).
- [x] Sección "Sobre nosotros / Metodología" con imagen, lista de beneficios y CTA.
- [x] Catálogo de programas con imagen, duración, nivel, precio y CTA de inscripción.
- [x] Galería de instalaciones con filtros y lightbox.
- [x] Testimonios en carrusel real (no estático) con controles y dots.
- [x] Blog con tarjetas, categorías, fecha y autor.
- [x] Franja CTA de contacto/reserva y footer completo de 4 columnas.
- [x] Espaciado y ritmo vertical consistentes (secciones 64–120 px).
- [x] Iconografía de línea coherente (SVG inline, sin librerías pesadas).

## 2. Responsividad real

- [x] **375 px** (móvil): sin scroll horizontal, menú hamburguesa funcional, texto legible, CTA apilados.
- [x] **320 px** (móvil pequeño): sin scroll horizontal; los botones largos envuelven el texto en lugar de desbordar.
- [x] **768 px** (tablet): grids de 2 columnas, header usable, imágenes sin deformar.
- [x] **1280 px+** (escritorio): contenedor centrado de 1200 px, hero equilibrado, sin líneas de texto largas.
- [x] Ninguna imagen supera su contenedor (`max-width: 100%`).
- [x] Tablas/planes se convierten en tarjetas o scroll controlado en móvil.
- [x] Menú móvil cierra con Escape, clic en backdrop y clic en enlace.
- [x] El mapa iframe es responsivo (relación de aspecto / altura fluida).

## 3. Limpieza legal y técnica

- [x] Cero Bootstrap, Tailwind, React, Vue, Angular, jQuery.
- [x] Cero menciones a "Colorlib", "CC BY 3.0" o plantillas de terceros en HTML, CSS, JS o metadatos.
- [x] Sin comentarios de licencia de terceros.
- [x] Sin enlaces `href="#"` inútiles: los controles usan `<button type="button">`.
- [x] Sin dependencias JS externas.
- [x] Fuentes e imágenes con origen declarado (Google Fonts / Unsplash / OSM).

## 4. Navegación y enlaces

- [x] Navbar enlaza correctamente a las 5 páginas + inicio.
- [x] Enlace activo marcado con `aria-current="page"` y estilo visual.
- [x] Todos los CTA de "Reservar / Agendar / Contactar / Inscribirse" llevan a `#formulario-reserva` o `contacto.html?curso=...#formulario-reserva`.
- [x] El curso se preselecciona en el formulario al llegar desde una tarjeta.
- [x] Footer enlaza a páginas reales y a anclas existentes.
- [x] Enlaces sociales abren en pestaña nueva con `rel="noopener noreferrer"`.
- [x] No hay enlaces internos rotos (verificado con script de comprobación).
- [x] `blog-detalle.html` enlaza de vuelta al blog y a artículos relacionados existentes.

## 5. Formulario operativo (`js/form.js`)

- [x] Campos: nombre, email, teléfono, nombre del perro, raza, edad, curso, fecha y mensaje.
- [x] Validación en tiempo real (input/blur) y al enviar.
- [x] Email con formato válido; teléfono español/internacional aceptado.
- [x] Fecha mínima = hoy; no se aceptan fechas pasadas.
- [x] Mensajes de error visibles, asociados con `aria-describedby` y `aria-invalid`.
- [x] Estados visuales de error y éxito.
- [x] Prevención de envío vacío.
- [x] Simulación de envío con estado "Enviando…" y feedback inmediato.
- [x] Resumen de la reserva confirmada en pantalla.
- [x] Registro guardado en `localStorage` (`huellacanina_reservas`).
- [x] Endpoint configurable documentado (`FORM_ENDPOINT`) para Formspree/EmailJS/backend.
- [x] El formulario del index y el de contacto funcionan de forma independiente (IDs únicos).
- [x] Preselección de curso por `?curso=slug`.
- [x] Contador de caracteres del mensaje y checkbox de privacidad obligatorio.

## 6. JavaScript y consola

- [x] Sin errores ni warnings en consola en las 6 páginas.
- [x] Scripts con `defer` y código tolerante a elementos ausentes.
- [x] Slider: autoplay, flechas, dots, swipe, teclado, pausa al hover/focus, respeta `prefers-reduced-motion`.
- [x] Lightbox: abre, cierra con Escape/botón/backdrop, navega con flechas, bloquea scroll de fondo.
- [x] Filtros de galería y tabs de servicios actualizan estado y `aria-pressed`.
- [x] Acordeón FAQ con `aria-expanded` y altura animada.
- [x] Buscador del blog filtra sin recargar y muestra estado vacío.
- [x] Newsletter valida email y muestra confirmación.
- [x] Año del footer se actualiza dinámicamente.
- [x] Fallback de imagen rota hacia `assets/img/placeholder.svg`.

## 7. Accesibilidad y semántica

- [x] Un solo `<h1>` por página y jerarquía de encabezados coherente.
- [x] `alt` descriptivo en imágenes de contenido; decorativas con `alt=""`.
- [x] Landmarks: `header`, `nav`, `main`, `section`, `footer`.
- [x] Skip link al contenido principal.
- [x] Foco visible en enlaces, botones, inputs y controles del slider.
- [x] Contraste suficiente de texto sobre fondos (tinta sobre crema, blanco sobre coral/ink).
- [x] Formularios con `<label>` real y agrupación semántica.
- [x] `prefers-reduced-motion` desactiva animaciones no esenciales.

## 8. SEO y metadatos

- [x] `<title>` y `<meta name="description">` únicos por página.
- [x] Open Graph básico (título, descripción, tipo, imagen).
- [x] `lang="es"`, `charset`, `viewport`.
- [x] Favicon enlazado.
- [x] Datos estructurados `LocalBusiness` en la home.
- [x] URLs relativas correctas entre páginas.

## 9. Rendimiento

- [x] Imágenes con `loading="lazy"` fuera del primer viewport.
- [x] Hero con `fetchpriority="high"` y dimensiones declaradas.
- [x] CSS dividido en 3 archivos, sin duplicación grave.
- [x] JS sin librerías; listeners pasivos donde aplica.
- [x] Sin animaciones que fuercen layout en scroll (solo `transform`/`opacity`).

---

## Registro de auditoría

| Fecha | Alcance | Resultado | Notas |
| --- | --- | --- | --- |
| 2026-12-02 | Estructura y gobernanza | OK | 3 archivos de control creados |
| 2026-12-02 | Desktop 1440×900 | OK | 6 páginas revisadas, sin errores de consola |
| 2026-12-02 | Tablet 768×1024 | OK | Grids y menú correctos |
| 2026-12-02 | Móvil 375×812 | OK | Sin overflow horizontal |
| 2026-12-02 | Formularios | OK | Validación, resumen y localStorage verificados |
| 2026-12-02 | Enlaces internos | OK | 0 rotos |
| 2026-12-02 | Limpieza legal | OK | 0 referencias a terceros |
| 2026-12-02 | Barrido 320–1440 px | OK | 6 páginas × 10 anchos, sin overflow horizontal |
| 2026-12-02 | Interacciones | OK | Slider, lightbox, filtros, acordeón, buscador, newsletter y menú móvil |
| 2026-12-02 | Flujo de reserva | OK | Envío vacío (7 errores), envío válido, resumen, localStorage y reset |
| 2026-12-02 | Preselección de curso | OK | `?curso=agilidad` en index y contacto |
| 2026-12-02 | Imágenes remotas | OK | 61 URLs Unsplash verificadas (HTTP 200) |
| 2026-12-02 | Consola y red | OK | 0 errores/warnings, 0 respuestas 4xx/5xx |
