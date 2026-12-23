# SPEC 07 — Mejoras de estructura, layout y animaciones sin alterar contenido

> **Estado:** Aprobado
> **Depende de:** SPEC 01, SPEC 03, SPEC 06
> **Fecha:** 2026-12-22
> **Objetivo:** Aplicar mejoras estructurales de layout, navegación responsive y micro-interacciones animadas en el portafolio respetando `prefers-reduced-motion` y manteniendo intacta toda la información existente.

## Por qué existe esta spec

La revisión técnica y la crítica visual en Stitch (`projects/2877070215597339735`, nodo `node_6928222473617242459`) detectaron oportunidades de navegación móvil, equilibrio visual en la grilla de 3 proyectos, escaneabilidad del stack, jerarquía de la experiencia y fluidez de animaciones bajo el pliegue. El usuario aprobó avanzar con todas esas mejoras bajo la condición estricta de **no modificar ningún texto, dato personal, métrica ni colección en `src/data/`**.

## Alcance

**Incluye:**

- **A1 — Navegación móvil, `backdrop-blur` y preservación de subruta (`src/components/Navigation.tsx`):**
  - Botón de menú móvil accesible en `< md` (`aria-expanded`, `aria-controls`, `aria-label`) y panel desplegable con los mismos 7 enlaces actuales.
  - Cierre del panel móvil al seleccionar un enlace, al pulsar `Escape` o al redimensionar a `>= md`.
  - `backdrop-blur-md` en el `<header>` sticky (conservando contraste y borde inferior).
  - Selector `ES / EN` basado en `usePathname()` para conservar la subruta activa (p. ej., `/es/blog` ↔ `/en/blog`, `/es/blog/[slug]` ↔ `/en/blog/[slug]`).
- **A2 — Proyectos en layout asimétrico `1 + 2` (`src/components/ProjectGrid.tsx`):**
  - Reorganizar los 3 proyectos existentes sin modificar `src/data/projects.ts`.
  - `Products Launcher` ocupa ancho completo en la fila superior como tarjeta destacada e incluye un diagrama SVG minimalista inline de su flujo descrito en los datos (`Client → API Gateway → 5 NestJS Services → NATS → AWS EKS`), con tokens de color del tema actual.
  - `Event Manager API` y `Mis Garantías` se renderizan debajo en 2 columnas (`md:grid-cols-2`) sin hueco huérfano.
  - Mostrar las tecnologías derivándolas del string `project.technologies` existente (`split("·")`) como chips pequeños consistentes con el estilo visual de Stack.
- **A3 — Alturas flexibles en Stack (`src/app/[locale]/page.tsx`):**
  - Reemplazar `md:h-6` y `md:h-10` fijos en las tarjetas de Stack por `min-h-*` / flujo flex natural para evitar recortes o superposición de texto.
- **A4 — Filtro por categoría en Stack (`src/components/StackFilter.tsx`):**
  - Barra de pestañas encima del grid de Stack (`Todos` / `All` + las 6 categorías existentes) con indicador activo animado (`layoutId`).
  - Conservar sin cambios las 6 categorías y las 42 tecnologías en `src/data/stack.ts`.
- **A5 — Experiencia como línea de tiempo vertical (`src/components/ExperienceTimeline.tsx`):**
  - Reemplazar los divisores horizontales por una línea vertical con nodos por rol, destacando visualmente el nodo más reciente (`Coopmego`, índice `0`).
  - Mantener intactos los 5 roles, periodos, ubicaciones y viñetas de `src/data/experience.ts`.
- **A6 — Fondo sutil en el Hero (`src/components/HomeHero.tsx`):**
  - Añadir una cuadrícula de puntos tenue desvanecida mediante máscara radial (`pointer-events-none`, `aria-hidden="true"`) y un brillo radial cobalt suave detrás de `TerminalCard`, usando CSS puro y tokens del tema.
- **A7 — Título dinámico en la terminal (`src/components/TerminalCard.tsx`):**
  - Actualizar el nombre de archivo de la barra superior (`profile.ts` / `security.yml`) para reflejar la pestaña activa, sin modificar los textos internos de ninguno de los dos paneles.
- **A8 — Compactación de `#blog` y consistencia en `/blog/[slug]` (`src/app/[locale]/page.tsx`, `src/app/[locale]/blog/[slug]/page.tsx`):**
  - Reducir el padding vertical de la sección `#blog` en la home (`py-12 md:py-16`) conservando intacto su encabezado, texto y botón.
  - Incorporar `<Navigation locale={locale} />` y un `<footer>` consistente con `/[locale]/blog` en la página de artículo `/[locale]/blog/[slug]`.
- **B1 — Reveal al hacer scroll (`src/components/Reveal.tsx`):**
  - Wrapper ligero de cliente basado en `motion` (`whileInView`, `viewport={{ once: true, amount: "some" }}`, `opacity` + `y: 12–16px`, duración `500ms`, easing `[0.16, 1, 0.3, 1]`, soporte `delay`/`stagger`) para `#perfil`, `#stack`, `#experiencia`, `#proyectos`, `#formacion`, `#blog` y `#contacto`.
  - Respetar `useReducedMotion()`: estado final inmediato sin desplazamiento ni fade.
- **B2 — Micro-animaciones en la terminal (`src/components/TerminalCard.tsx`):**
  - Indicador inferior deslizante (`layoutId`) al cambiar entre `profile.ts` y `security.yml`.
  - Transición suave (`AnimatePresence mode="wait"`) entre paneles con opacidad + desplazamiento vertical corto (`150ms`), en lugar de `hidden` abrupto.
  - Cursor parpadeante sutil (desactivado en `prefers-reduced-motion`) al final de `$ whoami` y `$ status --check`.
- **B3 — Scroll-spy en la navegación (`src/components/Navigation.tsx`):**
  - `IntersectionObserver` sobre las secciones de la home (`#perfil`, `#stack`, `#experiencia`, `#proyectos`, `#formacion`, `#contacto`) cuando se renderiza en la ruta principal, destacando el enlace activo con indicador `layoutId`.
- **B4 — Pulso de disponibilidad (`src/components/HomeHero.tsx`):**
  - Anillo de pulso discreto (`motion-safe:animate-ping` con opacidad baja) en el punto verde de estado online.
- **B5 — Acordeón animado en formación complementaria (`src/components/AdditionalLearning.tsx`):**
  - Rotar 180° el icono `expand_more` al abrir y animar la apertura/cierre del panel (`AnimatePresence` + `opacity` / `height`) respetando `useReducedMotion()`.
- **B6 — Icono de estado en copiar correo (`src/components/CopyEmailButton.tsx`):**
  - Cambiar el icono Material Symbol de `content_copy` a `check` (`success`) o `error` (`error`) con transición suave durante los 2 s existentes.
- **B7 — Progreso del timeline de experiencia ligado al scroll (`src/components/ExperienceTimeline.tsx`):**
  - Línea vertical de acento cobalt que crece con `useScroll` + `useTransform` (`scaleY` sobre `origin-top`), estática/completa cuando `prefers-reduced-motion` está activo.
- **B8 — Glow radial sutil al pasar el cursor (`src/components/SpotlightCard.tsx`):**
  - Contenedor reutilizable que actualiza `--spot-x` / `--spot-y` vía CSS variables en `onPointerMove` para mostrar un resplandor radial tenue únicamente en dispositivos con `@media (hover: hover)` y sin `prefers-reduced-motion`, aplicado a tarjetas de Proyectos y Contacto.

**Fuera de alcance (no se modifica en esta spec):**

- Cualquier texto, bio, principio, logro, fecha, certificación, curso, correo, enlace o proyecto en `src/data/` o `copy` de `src/app/[locale]/page.tsx`.
- Eliminar u ocultar la sección `#blog` o su enlace en el menú.
- Corregir textos mezclados de idioma dentro de `TerminalCard.tsx`, el `heroText` en inglés o el punto final de `profile.principles[3]` (son cambios de copy).
- Cambiar la paleta de colores o las tipografías definidas en `globals.css`.
- Migrar iconos de Material Symbols a `lucide-react` o añadir `generateMetadata` bilingüe / imagen OpenGraph.
- Reutilizar o eliminar `src/lib/github.ts`.
- Instalar nuevas dependencias npm.

## Modelo de datos

No se introduce persistencia ni cambios en `src/data/`. Se reutilizan intactos los tipos y datos existentes (`profile`, `stack`, `stackTechnologyIcons`, `experience`, `projects`, `certifications`, `additionalLearning`, `blogPosts`).

Únicamente se añaden dos utilidades/tipos locales de presentación:

- `StackCategoryFilter = "all" | StackGroup["title"]` dentro de `src/components/StackFilter.tsx`.
- Etiquetas funcionales mínimas para los nuevos controles interactivos (no reemplazan ningún texto existente):
  - Stack filter: `{ es: "Todos", en: "All" }`
  - Menú móvil (`aria-label`): `{ es: "Abrir menú", en: "Open menu" }` / `{ es: "Cerrar menú", en: "Close menu" }`

Para el chip de tecnologías en `ProjectGrid.tsx`, se transforma al vuelo `project.technologies.split("·").map((t) => t.trim()).filter(Boolean)`.

## Archivos previstos

**Nuevos:**

- `src/components/Reveal.tsx`
- `src/components/StackFilter.tsx`
- `src/components/ExperienceTimeline.tsx`
- `src/components/SpotlightCard.tsx`

**Modificados:**

- `src/components/Navigation.tsx`
- `src/components/HomeHero.tsx`
- `src/components/TerminalCard.tsx`
- `src/components/ProjectGrid.tsx`
- `src/components/AdditionalLearning.tsx`
- `src/components/CopyEmailButton.tsx`
- `src/app/[locale]/page.tsx`
- `src/app/[locale]/blog/[slug]/page.tsx`
- `src/app/globals.css` (solo utilidades mínimas de animación CSS para cursor parpadeante, máscara de puntos del hero y regla `@media (hover: hover)` del spotlight, respetando `prefers-reduced-motion`)

**Sin cambios:**

- `src/data/*` (todos los archivos de datos intactos)
- `src/lib/github.ts`
- `src/app/[locale]/layout.tsx`
- `package.json`, `package-lock.json`
- `specs/.spec-config.yml`

## Plan de implementación

1. **Estilos base y primitiva `Reveal`.**
   - Añadir en `src/app/globals.css` las utilidades mínimas para el fondo de puntos con máscara del hero, el cursor parpadeante de la terminal y el glow de `SpotlightCard` (desactivados bajo `prefers-reduced-motion`).
   - Crear `src/components/Reveal.tsx` (`Reveal` y/o `RevealGroup`/`RevealItem`) usando `motion` con `viewport={{ once: true, amount: "some" }}` y `useReducedMotion()`.
   - Verificación rápida: `npx tsc --noEmit`.

2. **Navegación móvil, `backdrop-blur`, ruta `ES / EN` y scroll-spy (`Navigation.tsx`).**
   - Añadir `backdrop-blur-md` al header sticky.
   - Calcular enlaces de `ES / EN` preservando la subruta actual mediante `usePathname()`.
   - Implementar scroll-spy con `IntersectionObserver` y subrayado/indicador animado `layoutId` cuando el usuario está en la home (`/${locale}`).
   - Añadir botón hamburguesa + drawer/panel móvil desplegable accesible (`aria-expanded`, `aria-controls`, cierre con `Escape`, enlace o resize `>= md`) con animación suave.

3. **Hero con profundidad sutil y pulso de disponibilidad (`HomeHero.tsx`).**
   - Añadir capa decorativa `pointer-events-none` con cuadrícula de puntos tenue desvanecida y brillo radial cobalt detrás de `TerminalCard`.
   - Añadir anillo de pulso sutil (`motion-safe`) al punto verde de `status-online`.

4. **Terminal dinámica y animada (`TerminalCard.tsx`).**
   - Sincronizar el título de la barra superior con la pestaña activa (`profile.ts` / `security.yml`).
   - Añadir indicador inferior deslizante con `layoutId` en el `tablist`.
   - Reemplazar `hidden` por `AnimatePresence mode="wait"` con transición corta de opacidad y `y`.
   - Añadir cursor parpadeante discreto al final de `$ whoami` y `$ status --check`.
   - Mantener sin cambios todo el texto existente dentro de ambos paneles.

5. **Micro-interacciones en `AdditionalLearning.tsx` y `CopyEmailButton.tsx`.**
   - En `AdditionalLearning.tsx`: rotar 180° `expand_more` y animar apertura/cierre con `AnimatePresence` + `height`/`opacity` respetando `useReducedMotion()`.
   - En `CopyEmailButton.tsx`: cambiar dinámicamente el icono (`content_copy` → `check` / `error`) con transición breve durante los 2 s del feedback existente.

6. **Stack filtrable y alturas flexibles (`StackFilter.tsx` + `page.tsx`).**
   - Crear `src/components/StackFilter.tsx` con pestañas (`Todos`/`All` + 6 grupos), indicador `layoutId` y grid responsive animado (`AnimatePresence` / `layout` sutil) manteniendo intactos todos los iconos, descripciones y 42 tecnologías.
   - Quitar alturas fijas `md:h-6` y `md:h-10` usando `min-h-*` o flex natural.

7. **Timeline vertical de Experiencia con progreso en scroll (`ExperienceTimeline.tsx` + `page.tsx`).**
   - Crear `src/components/ExperienceTimeline.tsx` con línea base vertical, línea de progreso ligada a `useScroll` + `useTransform` (`scaleY`), y nodos (destacando el rol más reciente de Coopmego).
   - Conectar `experience` desde `src/app/[locale]/page.tsx` sin modificar ningún texto.

8. **Proyectos `1 + 2` con diagrama SVG + `SpotlightCard` (`SpotlightCard.tsx` + `ProjectGrid.tsx` + `page.tsx`).**
   - Crear `src/components/SpotlightCard.tsx` para el glow radial sutil en desktop (`@media (hover: hover)`).
   - Actualizar `ProjectGrid.tsx` para renderizar `Products Launcher` a ancho completo arriba con un diagrama SVG minimalista (`Client → API Gateway → 5 NestJS Services → NATS → AWS EKS`), y debajo `Event Manager API` y `Mis Garantías` en `md:grid-cols-2`.
   - Renderizar las tecnologías como chips derivados de `project.technologies.split("·")`.
   - Envolver la tarjeta de Contacto en `SpotlightCard`.

9. **Integración de `Reveal` en secciones, compactación de `#blog` y layout de `/blog/[slug]`.**
   - Envolver el contenido de `#perfil`, `#stack`, `#experiencia`, `#proyectos`, `#formacion`, `#blog` y `#contacto` en `src/app/[locale]/page.tsx` con `Reveal` respetando las duraciones del tema (`500ms`).
   - Reducir el padding vertical de `#blog` a `py-12 md:py-16` conservando todo su contenido.
   - Añadir `<Navigation locale={locale} />` y `<footer>` consistente a `src/app/[locale]/blog/[slug]/page.tsx`.

## Criterios de aceptación

- [x] No se ha modificado ningún archivo bajo `src/data/` ni ningún texto dentro de `copy` en `src/app/[locale]/page.tsx`.
- [x] En móvil (`< 768px`), el header muestra un botón de menú que abre/cierra un panel con los mismos 7 enlaces y se cierra con `Escape` o al pulsar un enlace.
- [x] El header sticky aplica `backdrop-blur-md` y el selector `ES / EN` conserva la subruta (`/es/blog` ↔ `/en/blog`).
- [x] Al hacer scroll en la home en desktop, el scroll-spy resalta la sección visible con indicador animado.
- [x] El Hero muestra fondo de puntos tenue, brillo radial detrás de la terminal y pulso sutil en el punto verde de disponibilidad.
- [x] En `TerminalCard.tsx`, el título de la ventana cambia entre `profile.ts` y `security.yml`, las pestañas tienen indicador deslizante, los paneles transicionan suavemente y se muestra un cursor parpadeante discreto.
- [x] `AdditionalLearning.tsx` rota el chevron 180° y anima suavemente la apertura/cierre del panel de cursos.
- [x] `CopyEmailButton.tsx` cambia el icono a `check` en éxito y `error` en error durante los 2 s de feedback.
- [x] Stack conserva las 6 categorías y las 42 tecnologías, no usa alturas fijas `md:h-6` / `md:h-10` que recorten texto y permite filtrar por categoría (`Todos` / `All` + 6 grupos).
- [x] Experiencia se muestra como línea de tiempo vertical con los 5 roles intactos, nodo destacado para el primer rol (Coopmego) y línea de progreso que responde al scroll.
- [x] Proyectos muestra los 3 proyectos sin hueco vacío: `Products Launcher` a ancho completo arriba con diagrama SVG minimalista de arquitectura y debajo `Event Manager API` y `Mis Garantías` en 2 columnas (`md:grid-cols-2`), con tecnologías en chips.
- [x] Las tarjetas de Proyectos y Contacto presentan un resplandor radial sutil al mover el cursor únicamente en dispositivos con hover.
- [x] Todas las secciones bajo el pliegue se revelan con `opacity` + `translateY` al entrar en viewport (`once: true`).
- [x] Con `prefers-reduced-motion: reduce`, las animaciones de entrada, scroll, acordeón, cursor y pulso quedan desactivadas o en estado final inmediato.
- [x] `#blog` mantiene su encabezado, texto y botón con padding vertical más compacto (`py-12 md:py-16`).
- [x] `/[locale]/blog/[slug]` renderiza `<Navigation>` y `<footer>`.
- [ ] No existe desbordamiento horizontal en `1440×900`, `768×1024` ni `390×844` en `/es` y `/en`.
- [x] `npm run lint` termina con código cero.
- [x] `npx tsc --noEmit` termina con código cero.
- [x] `npm run build` termina con código cero.

## Decisiones tomadas y descartadas

- **Sí:** mantener intactos todos los textos, datos y colecciones (`src/data/*` y `copy`), por indicación explícita del usuario.
- **No:** corregir textos mezclados de `TerminalCard.tsx`, el `heroText` en inglés o eliminar el Blog en esta spec (serían cambios de contenido).
- **Sí:** destacar `Products Launcher` en el layout `1 + 2` con diagrama SVG minimalista basado únicamente en su descripción actual (`5 NestJS Services`, `NATS`, `AWS EKS`).
- **No:** usar un grid de 3 columnas iguales (menos impacto visual y menos espacio para el diagrama arquitectónico).
- **Sí:** añadir filtro interactivo en Stack conservando las 42 tecnologías y 6 categorías.
- **No:** eliminar ni reducir tecnologías del Stack.
- **Sí:** usar `motion` (ya instalado en v15) para `whileInView`, `AnimatePresence`, `layoutId` y `useScroll`/`useTransform`, respetando `useReducedMotion()`.
- **No:** instalar librerías adicionales de animación o utilidades CSS.
- **Sí:** mantener `SpotlightCard` solo en `@media (hover: hover)` mediante CSS variables para evitar renders de React al mover el mouse.
- **No:** usar `useState` para las coordenadas del cursor.

## Riesgos identificados

| Riesgo | Mitigación |
| --- | --- |
| `whileInView` deja una sección invisible en pantallas muy cortas | Usar `viewport={{ once: true, amount: "some" }}` (estándar en `motion` para asegurar disparo en elementos altos). |
| `useScroll` sobre un contenedor `relative` genera desajustes de hidratación | Asegurar que el `ref` exista desde el primer render en un Client Component y no leer layout en SSR; desactivar el transform con `useReducedMotion()`. |
| El diagrama SVG de `Products Launcher` desborda en `390px` | Envolverlo en un contenedor flexible/scrollable o usar `viewBox` responsivo con texto legible y probar en móvil. |
| El `backdrop-blur-md` en header afecta contraste o rendimiento en móviles modestos | Conservar alta opacidad (`bg-dark-surface/85`–`90`) junto con `backdrop-blur-md`. |
| `ES / EN` en rutas internas construye una URL inválida | Reemplazar únicamente el primer segmento `/es` o `/en` de `usePathname()`, con fallback seguro a `/${targetLocale}`. |
| `layoutId` compartido entre instancias de `Navigation` o `StackFilter` colisiona | Usar nombres únicos por componente (`nav-active-pill`, `terminal-tab-underline`, `stack-filter-pill`). |

## Lo que **no** incluye esta spec

- Cambios en `src/data/*`, textos en `copy`, `TerminalCard` copy o rutas del blog.
- Ocultar o eliminar la sección `#blog` o su enlace en el header.
- Migración de iconos de Material Symbols a `lucide-react`.
- `generateMetadata` bilingüe o imagen OpenGraph.
- Limpieza de `src/lib/github.ts`.
- Nuevas dependencias npm o runner de pruebas automatizadas.
