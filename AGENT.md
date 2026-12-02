# AGENT.md — Orquestador de modelos gratuitos

Proyecto: **Huella Canina** — Escuela de Adiestramiento Canino (landing multipágina en HTML/CSS/JS puro).

Este documento define cómo se reparte el trabajo entre modelos gratuitos de OpenCode, el orden de ejecución por fases y la política de failover cuando un modelo agota cuota, alcanza un rate limit (HTTP 429) o sufre timeout.

---

## 1. Principios de ejecución

1. **Un solo dueño por fase.** Cada fase tiene un modelo responsable y un modelo suplente. Nunca dos modelos escriben el mismo archivo a la vez.
2. **Estado en `memory.md`.** Antes de empezar una sub-tarea, el modelo lee `memory.md`. Al terminarla, actualiza el estado y el "punto exacto de reanudación".
3. **Cambios pequeños y verificables.** Cada sub-tarea debe dejar el sitio en un estado navegable (sin HTML roto, sin CSS huérfano).
4. **Presupuesto de contexto.** Los archivos grandes se editan por secciones con `edit`, no se reescriben completos salvo que sea necesario.
5. **QA obligatorio.** Ninguna fase se marca `COMPLETADO` sin pasar el checklist de `qa.md`.

---

## 2. Modelos gratuitos y asignación de roles

| Rol | Responsabilidad | Modelo primario (gratuito) | Suplentes (en orden) |
| --- | --- | --- | --- |
| **Modelo A — Estructura** | HTML5 semántico, arquitectura de páginas, accesibilidad, SEO básico, enlaces y navegación | `opencode/big-pickle` | `google/gemini-2.0-flash-exp:free` → `deepseek/deepseek-chat:free` |
| **Modelo B — Estilos** | CSS3 modular, variables, Grid/Flexbox, sistema visual, responsive 375/768/1280 | `google/gemini-2.0-flash-exp:free` | `qwen/qwen-2.5-coder-32b-instruct:free` → `opencode/big-pickle` |
| **Modelo C — Lógica** | JavaScript ES6+ (menú, slider, filtros, lightbox, formulario, localStorage) | `deepseek/deepseek-chat:free` | `qwen/qwen-2.5-coder-32b-instruct:free` → `google/gemini-2.0-flash-exp:free` |
| **Modelo D — QA** | Auditoría visual/funcional, consola, enlaces, responsive, limpieza de licencias | `qwen/qwen-2.5-coder-32b-instruct:free` | `opencode/big-pickle` → `deepseek/deepseek-chat:free` |

> Nota: los identificadores son los gratuitos disponibles en el entorno OpenCode en el momento de crear este documento. Si un identificador deja de existir, se sustituye por el equivalente gratuito activo manteniendo el rol y el orden de failover.

### Criterios de selección
- **Ventana de contexto alta** para leer varios HTML + CSS a la vez (A y D).
- **Capacidad de código** para CSS/JS (B y C).
- **Velocidad** para iteraciones cortas de QA (D).

---

## 3. Fases del proyecto

| Fase | Entregable | Modelo | Estado |
| --- | --- | --- | --- |
| 0 | Gobernanza: `AGENT.md`, `memory.md`, `qa.md` | A | COMPLETADO |
| 1 | Análisis de referencia y extracción de tokens (color, tipografía, espaciado) | A | COMPLETADO |
| 2 | Esqueleto de carpetas + assets base (logo, favicon, placeholder) | A | COMPLETADO |
| 3 | `css/variables.css` y `css/styles.css` (sistema visual y componentes) | B | COMPLETADO |
| 4 | `css/responsive.css` (375 / 768 / 1280) | B | COMPLETADO |
| 5 | `index.html` (hero, servicios, metodología, galería, testimonios, blog, reserva) | A | COMPLETADO |
| 6 | `servicios.html` (cursos, planes, modalidades, FAQ, tabs) | A | COMPLETADO |
| 7 | `instalaciones.html` (galería filtrable + lightbox) | A | COMPLETADO |
| 8 | `blog.html` + `blog-detalle.html` (listado, buscador, sidebar) | A | COMPLETADO |
| 9 | `contacto.html` (formulario, horarios, mapa OSM) | A | COMPLETADO |
| 10 | `js/main.js` (menú, sticky, reveal, tabs, filtros, lightbox, acordeón, búsqueda) | C | COMPLETADO |
| 11 | `js/slider.js` (carrusel de testimonios, swipe, autoplay, a11y) | C | COMPLETADO |
| 12 | `js/form.js` (validación en vivo, localStorage, resumen, endpoint configurable) | C | COMPLETADO |
| 13 | QA final contra `qa.md` y actualización de `memory.md` | D | COMPLETADO |

---

## 4. Política de failover automático

Se aplica **sin reiniciar el proyecto** y sin perder trabajo:

```
si (respuesta == 429 | quota_exceeded | timeout | 5xx persistente) {
  1. Guardar en memory.md: fase, archivo, último bloque aplicado, siguiente paso.
  2. Marcar el modelo como "EN ENFRIAMIENTO" (cooldown 15 min).
  3. Seleccionar el siguiente modelo del rol en la tabla de suplentes.
  4. Reanudar desde el "punto de reanudación" exacto, no desde cero.
  5. Registrar el incidente en memory.md > Registro de cambios.
}
```

### Reglas de seguridad del failover
- **Nunca** dejar un archivo a medio escribir: si el corte ocurre durante un `write`, el modelo entrante valida el archivo y lo reescribe completo desde el último estado bueno.
- **Nunca** duplicar IDs, secciones o scripts al reanudar: el modelo entrante hace `grep` del marcador de sección antes de insertar.
- **Siempre** ejecutar una comprobación rápida tras reanudar: abrir la página, revisar consola y verificar que el CSS/JS carga.
- Si **todos** los modelos del rol están en cooldown, el proyecto queda en pausa controlada y `memory.md` registra `BLOQUEADO_POR_CUOTA` con el siguiente paso listo para retomar.

### Marcadores de reanudación
Cada sección HTML relevante lleva un comentario de control, por ejemplo:

```html
<!-- SECCIÓN: servicios | estado: COMPLETADO -->
```

El modelo entrante busca el marcador, no el número de línea. Así el failover es independiente de cambios de formato.

---

## 5. Contrato de calidad entre modelos

- **A entrega** HTML validable, con `alt`, `aria-*`, jerarquía de encabezados y enlaces reales (nunca `href="#"` salvo controles JS con `type="button"`).
- **B entrega** CSS sin `!important` innecesarios, mobile-first, sin desbordamiento horizontal, con estados `:focus-visible`.
- **C entrega** JS sin dependencias, con `defer`, tolerante a elementos ausentes (cada página tiene solo lo que necesita), sin errores en consola.
- **D no corrige estilo "a ojo"**: compara con `qa.md`, anota hallazgos y devuelve la corrección al rol correspondiente.

---

## 6. Definición de terminado (DoD)

Un módulo está terminado cuando:
1. Se ve correctamente en 375 px, 768 px y 1280 px.
2. No produce errores ni warnings en consola.
3. Todos los CTA de reserva/contacto llevan a `#formulario-reserva` o `contacto.html#formulario-reserva` con el curso preseleccionado.
4. No contiene referencias a Colorlib, CC BY 3.0 ni plantillas de terceros.
5. `memory.md` y `qa.md` reflejan el estado real.
