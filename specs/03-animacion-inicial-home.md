# SPEC 03 — Animación inicial de la home con Motion

> **Estado:** Implementado
> **Depende de:** SPEC 01
> **Fecha:** 2026-12-17
> **Objetivo:** Añadir una entrada escalonada con Motion para la navegación y el hero bilingüe, inspirada en OSS Hero y validada con Playwright MCP, con movimiento reducido y fallback sin JavaScript.

## Por qué existe esta spec

La home ya tiene una entrada CSS `fadeSlideUp` de 500 ms para el contenido y la terminal, con un retardo de 160 ms para esta última.

La nueva animación debe ofrecer una coreografía más deliberada sin cambiar el sistema visual ni convertir la carga en una espera.

La referencia `https://motion.dev/examples/react-hero-stagger` fue abierta con Playwright MCP durante la definición.

Su demo y código fuente pertenecen actualmente a Motion+, por lo que se tomará como inspiración visual y se implementará con las APIs abiertas de Motion, sin copiar código propietario.

## Alcance

**Incluye:**

- Añadir el paquete `motion` e importar sus APIs React desde `motion/react`.
- Animar la navegación y el hero únicamente al montar `/es` y `/en`.
- Mantener la navegación del blog sin animación de entrada.
- Ejecutar la secuencia al recargar la home, volver a ella desde el blog y cambiar entre `/es` y `/en`.
- Forzar el remontaje de la navegación y el hero con `key={lang}` al cambiar de idioma.
- Animar primero la navegación y comenzar el hero de forma solapada, aproximadamente 100 ms después.
- Escalonar el chip de disponibilidad, la etiqueta técnica, el titular, la descripción, los CTAs, los enlaces sociales y la terminal.
- Utilizar pasos de aproximadamente 70 ms y desplazamientos verticales de 12–16 px.
- Utilizar opacidad y transformaciones con un resorte amortiguado, sin rebote visual evidente.
- Completar la entrada en aproximadamente 1,2 segundos, con todos los elementos asentados antes de 1,5 segundos en las condiciones validadas.
- Mostrar todo el contenido inmediatamente y sin animación cuando exista `prefers-reduced-motion: reduce`.
- Mantener navegación y hero visibles cuando JavaScript esté deshabilitado o sus recursos no puedan hidratar la página.
- Conservar textos, enlaces, orden semántico, responsive, pestañas de la terminal y navegación sticky.
- Sustituir las clases CSS `animate-enter` y `animate-enter-delay-2` del hero por la coreografía de Motion.
- Validar la implementación con Playwright MCP en español e inglés, desktop, tablet y móvil.
- Guardar capturas en `playwright/actual/animacion-inicial/` y el informe en `playwright/reports/animacion-inicial-home.md`.

**Fuera de alcance:**

- Rediseñar la navegación, el hero, la terminal o cualquier otra sección.
- Cambiar textos, traducciones, contenido profesional o rutas.
- Animar la navegación del listado o los artículos del blog.
- Animaciones al hacer scroll, reveal de las demás secciones, parallax, 3D o bucles infinitos.
- Nuevas animaciones de hover, pestañas, copiado de correo, formación desplegable o cambio de idioma fuera de la entrada inicial.
- Un preloader, una pantalla de bienvenida, texto tecleado o una secuencia de arranque dentro de la terminal.
- Reproducir literalmente el código o los assets de OSS Hero.
- Comprar, exigir o integrar una suscripción a Motion+.
- Persistencia en `localStorage`, `sessionStorage`, cookies o archivos para recordar si la animación ya se mostró.
- Configurar un runner de tests automatizados.
- Animar las páginas internas del blog.

## Modelo de datos

No se introducen nuevas estructuras de contenido ni persistencia.

La extracción del hero utilizará estas props concretas:

```ts
type HomeHeroProps = {
  locale: Locale;
  availability: string;
  heroTitle: string;
  heroText: string;
  projectsLabel: string;
  contactLabel: string;
};

type NavigationProps = {
  locale: string;
  animateOnMount?: boolean;
};
```

`Locale` se reutilizará desde `src/data/types.ts`.

`animateOnMount` será opcional y tendrá valor predeterminado `false`, de modo que los usos existentes del blog no cambien.

Los parámetros de la coreografía se centralizarán dentro de `src/components/HomeHero.tsx` y `src/components/Navigation.tsx`:

```ts
const homeEntranceTiming = {
  navigationDuration: 0.3,
  heroDelay: 0.1,
  stagger: 0.07,
  distance: 16,
  hydrationFallbackDelay: 2,
} as const;
```

El objetivo de 1,2 segundos es un presupuesto visual de validación, no una duración rígida del resorte.

Los elementos animados llevarán `data-home-entrance` para que las reglas de accesibilidad, el fallback y Playwright puedan identificarlos sin depender de clases generadas.

## Archivos previstos

**Nuevos:**

- `src/components/HomeHero.tsx`
- `playwright/reports/animacion-inicial-home.md`
- Capturas y mediciones bajo `playwright/actual/animacion-inicial/`.

**Modificados:**

- `package.json`
- `package-lock.json`
- `src/app/[locale]/page.tsx`
- `src/components/Navigation.tsx`
- `src/app/globals.css`

**Conservados sin cambios funcionales:**

- `src/components/TerminalCard.tsx`
- `src/app/[locale]/layout.tsx`
- `src/app/[locale]/blog/page.tsx`
- `src/app/[locale]/blog/[slug]/page.tsx`
- Los archivos de `src/data/`.
- Las secciones Perfil, Stack, Experiencia, Proyectos, Formación, Blog y Contacto.

## Plan de implementación

1. **Añadir Motion.**
   - Instalar `motion` con npm y actualizar `package-lock.json`.
   - Comprobar que la aplicación sigue arrancando sin cambios visuales.

2. **Extraer el hero a una isla cliente.**
   - Crear `src/components/HomeHero.tsx` con `"use client"` y `HomeHeroProps`.
   - Trasladar el markup actual de `#inicio`, sus clases visuales, `profile` y `TerminalCard`.
   - Sustituir la sección inline de `src/app/[locale]/page.tsx` por `HomeHero` con las etiquetas localizadas.
   - Conservar temporalmente las entradas CSS actuales para que este paso no cambie el comportamiento visible.

3. **Implementar la coreografía del hero.**
   - Sustituir las clases `animate-enter` y `animate-enter-delay-2` por componentes `motion` y variantes `hidden`/`visible`.
   - Configurar el inicio del hero a 100 ms y el escalonado a 70 ms mediante las APIs de orquestación documentadas por Motion.
   - Aplicar el orden chip, etiqueta técnica, titular, descripción, CTAs, sociales y terminal.
   - Animar únicamente `opacity` y `transform`, con `y` entre 12 y 16 px y un resorte amortiguado sin rebote evidente.
   - Mantener el layout final y todas las clases responsive existentes.
   - Añadir `data-home-entrance` a cada elemento animado.

4. **Implementar la entrada condicional de la navegación.**
   - Convertir `Navigation.tsx` en una isla cliente y añadir `NavigationProps`.
   - Animar el `header` con una entrada breve de opacidad y desplazamiento vertical cuando `animateOnMount` sea `true`.
   - Mantener las clases sticky y todo el markup de navegación.
   - Usar `<Navigation locale={lang} animateOnMount />` solo en la home.
   - Añadir `key={lang}` a `Navigation` y `HomeHero` en la home para garantizar una nueva entrada al cambiar de idioma.
   - Comprobar que `/es/blog` y `/en/blog` siguen usando la navegación sin entrada animada.

5. **Añadir accesibilidad y fallbacks.**
   - Usar `useReducedMotion` para omitir la secuencia y establecer directamente el estado final cuando la preferencia esté activa.
   - Añadir en `globals.css` una regla para que `[data-home-entrance]` tenga `opacity: 1`, `transform: none` y ninguna animación bajo `prefers-reduced-motion: reduce`, incluso antes de la hidratación.
   - Añadir el mismo estado visible bajo `@media (scripting: none)` para JavaScript deshabilitado.
   - Añadir un keyframe de seguridad de duración cero y retardo de dos segundos que fuerce el estado final si los recursos JavaScript no llegan a hidratar la página.
   - Evitar que ese seguro interfiera con la secuencia normal, que debe haber terminado antes de su activación.
   - Eliminar los tokens y keyframes `animate-enter` que hayan quedado sin consumidores, conservando las transiciones y la compatibilidad del blog.

6. **Ejecutar las verificaciones técnicas.**
   - `npm run lint`
   - `npx tsc --noEmit`
   - `npm run build`
   - Corregir cualquier error antes de la validación visual.

7. **Validar la coreografía con Playwright MCP.**
   - Abrir `/es` y `/en` a `1440×900`, `768×1024` y `390×844`.
   - Esperar `document.fonts.ready` para las capturas del estado final.
   - Recargar cada combinación y registrar estados inicial, intermedio y final de los elementos `data-home-entrance`.
   - Comprobar que la navegación comienza primero, el hero se solapa y los siete elementos respetan el orden acordado.
   - Confirmar que todos alcanzan `opacity: 1` y `transform: none` antes de 1,5 segundos en las condiciones de la prueba.
   - Capturar inicio, aproximadamente 350 ms y estado final para `/es` en desktop y móvil.
   - Capturar el estado final de las seis combinaciones de idioma y viewport.
   - Comparar las posiciones finales con movimiento normal y reducido; la diferencia de layout no debe superar 1 px.
   - Comprobar que no existe desbordamiento horizontal ni errores de consola.
   - Verificar que los enlaces, CTAs y pestañas de la terminal siguen funcionando después de la entrada.

8. **Validar repetición y casos degradados con Playwright MCP.**
   - Comprobar una nueva secuencia al recargar `/es`, cambiar a `/en` y volver a la home desde `/es/blog`.
   - Comprobar que `/es/blog` y `/en/blog` no ejecutan la entrada de navegación.
   - Emular `prefers-reduced-motion: reduce` en las seis combinaciones y verificar contenido visible desde el primer estado capturado, sin desplazamiento ni secuencia escalonada.
   - Abrir una home con JavaScript deshabilitado y verificar navegación, titular, descripción, CTAs y terminal visibles inmediatamente.
   - Abrir otra home bloqueando los recursos JavaScript y verificar que el seguro de hidratación deja ese mismo contenido visible sin interacción en un máximo de 2,2 segundos.
   - Guardar todas las evidencias dentro de `playwright/actual/animacion-inicial/`.

9. **Registrar las evidencias finales.**
   - Crear `playwright/reports/animacion-inicial-home.md`.
   - Enlazar capturas y registrar orden, tiempos, estados finales, reduced motion, fallbacks, repetición y smoke de blog.
   - Documentar cualquier diferencia de temporización entre navegadores sin relajar los estados finales obligatorios.
   - No presentar la implementación como terminada si Playwright MCP no está disponible o alguna comprobación falla.

## Criterios de aceptación

- [x] `motion` figura en `package.json` y su versión queda fijada en `package-lock.json`.
- [x] La home utiliza APIs de `motion/react` para la entrada de navegación y hero.
- [x] `/es` y `/en` conservan los textos, enlaces y estructura visual final anteriores.
- [x] La animación de navegación solo se activa en la home.
- [x] La secuencia comienza con la navegación y el hero entra de forma solapada aproximadamente 100 ms después.
- [x] El orden del hero es chip, etiqueta técnica, titular, descripción, CTAs, sociales y terminal.
- [x] La configuración utiliza pasos de 70 ms y desplazamientos verticales entre 12 y 16 px.
- [x] El resorte no presenta un rebote visual evidente.
- [x] Todos los elementos están asentados antes de 1,5 segundos en las seis combinaciones validadas.
- [x] La animación solo modifica opacidad y transformaciones, sin animar propiedades de layout.
- [x] No existe desplazamiento de layout al comparar el estado final normal con reduced motion; la tolerancia máxima es 1 px.
- [x] La entrada se reproduce de nuevo al recargar, cambiar de idioma y volver desde el blog.
- [x] `key={lang}` garantiza el remontaje de navegación y hero al cambiar entre español e inglés.
- [x] `/es/blog` y `/en/blog` conservan la navegación sin animación inicial.
- [x] Con `prefers-reduced-motion: reduce`, todos los elementos son visibles desde el primer estado capturado y no ejecutan desplazamientos ni escalonado.
- [x] Con JavaScript deshabilitado, navegación y hero son visibles inmediatamente.
- [x] Con recursos JavaScript bloqueados, el fallback deja navegación y hero visibles en un máximo de 2,2 segundos.
- [x] La navegación conserva su comportamiento sticky después de incorporar Motion.
- [x] Las pestañas de la terminal, CTAs y enlaces continúan operativos.
- [x] Las clases `animate-enter` y `animate-enter-delay-2` ya no controlan el hero.
- [x] No existe desbordamiento horizontal a `390×844` en español ni inglés.
- [x] No aparecen errores de consola en las combinaciones validadas.
- [x] Existen capturas de inicio, estado intermedio y final en desktop y móvil, más el estado final de las seis combinaciones.
- [x] `playwright/reports/animacion-inicial-home.md` contiene las mediciones y evidencias finales.
- [x] `npm run lint` termina con código cero.
- [x] `npx tsc --noEmit` termina con código cero.
- [x] `npm run build` termina con código cero.
- [x] No se presenta una entrega final sin validación de Playwright MCP.

## Decisiones tomadas y descartadas

- **Sí:** una adaptación sobria de OSS Hero, porque conecta con el estilo técnico del portfolio sin alterar su diseño.
- **No:** copiar la implementación o los assets de la demo, porque actualmente pertenecen a Motion+.
- **Sí:** el paquete abierto `motion` con importaciones desde `motion/react`.
- **No:** añadir otra librería de animación o mantener dos sistemas de entrada sobre el mismo hero.
- **Sí:** navegación y hero en la secuencia inicial, según la elección del usuario.
- **No:** extender automáticamente esa animación a la navegación del blog.
- **Sí:** repetir la entrada en cada montaje de la home, incluidos cambio de idioma y regreso desde el blog.
- **No:** guardar una marca en `sessionStorage` o `localStorage` para mostrarla una sola vez.
- **Sí:** `key={lang}` para que el cambio de idioma produzca un remontaje real y no dependa del comportamiento implícito del App Router.
- **Sí:** ritmo equilibrado de 100 ms de inicio, 70 ms de escalonado y 12–16 px de recorrido.
- **No:** una versión más elástica, un reveal editorial por líneas o un arranque tecleado de terminal.
- **Sí:** resortes amortiguados sobre opacidad y transformaciones, sin modificar dimensiones ni posiciones de layout.
- **No:** preloader, espera bloqueante, animación infinita o interacción necesaria para revelar contenido.
- **Sí:** `HomeHero.tsx` como isla cliente y una prop opcional en `Navigation`, conservando `page.tsx` como componente servidor.
- **No:** convertir toda la home o el layout localizado en componentes cliente.
- **Sí:** reduced motion equivale a contenido inmediatamente visible, sin fade ni desplazamiento.
- **No:** conservar una animación de opacidad para usuarios que pidieron movimiento reducido.
- **Sí:** fallback inmediato sin JavaScript y seguro de visibilidad para hidratación fallida.
- **No:** dejar el contenido en `opacity: 0` cuando Motion no pueda ejecutarse.
- **Sí:** Playwright MCP como bloqueo obligatorio de entrega.
- **No:** configurar un runner de tests dentro de esta spec.

## Riesgos identificados

| Riesgo | Mitigación |
| --- | --- |
| El estado inicial renderizado en servidor deja contenido oculto si falla la hidratación | Reglas CSS para reduced motion y scripting deshabilitado, más un seguro de visibilidad a los dos segundos validado con recursos JavaScript bloqueados. |
| El cambio de idioma solo rerenderiza y no reinicia `initial` | Usar `key={lang}` en `Navigation` y `HomeHero`, y comprobar la repetición con Playwright MCP. |
| Un resorte tiene una duración real distinta según navegador y carga | Validar orden, ausencia de rebote evidente y estado final antes de 1,5 segundos, sin exigir frames intermedios idénticos. |
| Las animaciones alteran el layout o provocan overflow en móvil | Animar solo opacidad y transformaciones, comparar geometría final con reduced motion y medir `scrollWidth` en los tres viewports. |
| La preferencia reduced motion se aplica después del render inicial | Combinar `useReducedMotion` con una regla CSS que evita incluso un primer frame oculto o desplazado. |
| Convertir la navegación en cliente afecta al blog o al sticky | Mantener `animateOnMount=false` por defecto, conservar las clases del `header` y ejecutar smoke checks de blog y sticky. |
| Playwright MCP no está disponible | La entrega permanece bloqueada y se informa explícitamente del requisito pendiente. |

## Lo que **no** incluye esta spec

- Cambios de diseño, textos o contenido profesional.
- Animaciones de scroll o de las secciones posteriores al hero.
- Animación inicial de la navegación en el blog.
- Preloader, terminal tecleada, parallax, 3D o bucles.
- Copia del código o recursos de Motion+.
- Persistencia para limitar la frecuencia de la animación.
- Un runner de tests automatizados.
- Entrega sin evidencias de Playwright MCP.
