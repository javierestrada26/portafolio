# SPEC 01 — Rediseño de la home basado en la referencia

> **Estado:** Implementado
> **Depende de:** Ninguna
> **Fecha:** 2026-12-16
> **Objetivo:** Rediseñar la home bilingüe con el sistema visual de `references/code.html`, conservando el contenido acordado y validando la paridad responsive con Playwright MCP antes de la entrega.

## Por qué existe esta spec

La referencia modifica el sistema tipográfico, los colores, las tarjetas, la navegación y varias interacciones.

El proyecto actual utiliza CSS global y proyectos dinámicos. La migración debe mantener funcionales las rutas de blog y el contenido profesional existente sin sacrificar la fidelidad visual.

## Alcance

**Incluye:**

- Rediseñar `src/app/[locale]/page.tsx` para `/es` y `/en`.
- Adoptar los colores, tipografías, espaciados, bordes y animaciones de `references/code.html`.
- Mantener únicamente el tema oscuro.
- Integrar Tailwind CSS mediante PostCSS, sin utilizar el CDN de la referencia.
- Mantener las secciones Inicio, Perfil, Stack, Experiencia, Proyectos, Formación, Blog y Contacto.
- Conservar las cinco experiencias actuales, incluida Liid-LAB.
- Reorganizar el stack en seis tarjetas, fusionando Real-Time Communication con Backend Development.
- Conservar las 41 tecnologías actuales.
- Mostrar cuatro proyectos curados con descripciones bilingües y URLs reales.
- Mantener la sección de blog en la home como una sección estándar con tarjeta y CTA.
- Implementar las pestañas de la terminal, el desplegable de cursos y el copiado de correo.
- Traducir toda la home al español e inglés.
- Mantener `/es/blog`, `/en/blog` y los artículos funcionales, sin rediseñar su contenido.
- Validar desktop, móvil e interacciones mediante Playwright MCP.
- Guardar todas las evidencias generadas por Playwright dentro de `playwright/`.

**Fuera de alcance:**

- Selector de tema claro/oscuro.
- Rediseño del listado interno o los artículos del blog.
- Nuevos artículos o cambios en `src/data/blog.ts`.
- Consultas dinámicas a GitHub desde la home.
- Actualización dinámica de estrellas.
- Formulario de contacto, backend o servicio de envío de correos.
- CMS, base de datos o persistencia del idioma fuera de la URL.
- Nuevo menú móvil.
- Configuración de un runner de tests.
- Modificación de `references/code.html`.
- Eliminación de `src/lib/github.ts`.

## Modelo de datos

Se introducirá `src/data/types.ts`:

```ts
export type Locale = "es" | "en";

export type LocalizedText = Record<Locale, string>;

export type LocalizedList = Record<Locale, string[]>;

export type FeaturedProject = {
  category: LocalizedText;
  title: string;
  description: LocalizedText;
  technologies: string;
  repositoryUrl: string;
  stars?: number;
};
```

El contenido permanecerá separado por dominio:

- `src/data/profile.ts`: perfil, textos descriptivos y educación bilingües.
- `src/data/stack.ts`: seis grupos bilingües con todas las tecnologías actuales.
- `src/data/experience.ts`: las cinco experiencias actuales con roles, periodos y logros localizados.
- `src/data/certifications.ts`: certificaciones y formación complementaria localizadas.
- `src/data/projects.ts`: los cuatro proyectos curados.
- `src/app/[locale]/page.tsx`: únicamente etiquetas generales de navegación, secciones, botones y estados de interfaz.

Los nombres oficiales de certificaciones y tecnologías se conservarán como nombres propios.

### Stack resultante

1. **Backend & Real-Time**
   - Incluye Backend Development, Real-Time Communication y sus diez tecnologías.
2. **DevOps & Infrastructure**
   - Conserva sus ocho tecnologías.
3. **Security & DevSecOps**
   - Conserva sus siete tecnologías.
4. **Databases & Data**
   - Conserva sus seis tecnologías.
5. **Frontend Development**
   - Conserva sus cinco tecnologías.
6. **AI-Assisted Development**
   - Conserva sus cinco tecnologías.

### Proyectos curados

| Proyecto | Repositorio | Estrellas visibles |
| --- | --- | ---: |
| Event Manager API | `https://github.com/javierestrada26/event-manager-api` | 1 |
| GitHub Webhooks + Discord | `https://github.com/javierestrada26/github-webhooks` | 1 |
| Clean Backend Template | `https://github.com/javierestrada26/clean-backend` | Sin indicador |
| Docker GraphQL Service | `https://github.com/javierestrada26/docker-graphql` | Sin indicador |

Las descripciones y tecnologías seguirán la referencia. Las URLs genéricas serán reemplazadas por las URLs anteriores.

No se introduce persistencia en `localStorage`, IndexedDB ni archivos nuevos de estado.

## Archivos previstos

**Nuevos:**

- `postcss.config.mjs`
- `src/data/types.ts`
- `src/data/projects.ts`
- `src/components/TerminalCard.tsx`
- `src/components/AdditionalLearning.tsx`
- `src/components/CopyEmailButton.tsx`

**Modificados:**

- `package.json`
- `package-lock.json`
- `src/app/globals.css`
- `src/app/[locale]/layout.tsx`
- `src/app/[locale]/page.tsx`
- `src/components/Navigation.tsx`
- `src/components/SectionHeading.tsx`
- `src/components/ProjectGrid.tsx`
- `src/data/profile.ts`
- `src/data/stack.ts`
- `src/data/experience.ts`
- `src/data/certifications.ts`

**Conservados sin cambios funcionales:**

- `src/lib/github.ts`
- `src/data/blog.ts`
- `src/app/[locale]/blog/page.tsx`
- `src/app/[locale]/blog/[slug]/page.tsx`
- `references/code.html`

## Plan de implementación

1. **Integrar Tailwind CSS.**
   - Añadir `tailwindcss` y `@tailwindcss/postcss`.
   - Crear `postcss.config.mjs`.
   - Incorporar `@import "tailwindcss"` sin eliminar todavía los estilos necesarios del blog.
   - Comprobar que la aplicación sigue arrancando.

2. **Definir los tokens visuales.**
   - Trasladar colores, espaciados, tipografías, tamaños, radios y transiciones a `@theme`.
   - Configurar el variant `dark` mediante clase.
   - Mantener el radio de `8px` de los botones de la referencia al sustituir el antiguo `rounded` configurable.

3. **Configurar fuentes y documento.**
   - Cargar Wix Madefor Display, Instrument Sans y Source Code Pro mediante `next/font/google`.
   - Aplicar las variables de fuente y la clase `dark` en `src/app/[locale]/layout.tsx`.
   - Cargar Material Symbols Outlined para los iconos de la home.

4. **Crear los tipos bilingües y adaptar el perfil.**
   - Añadir `src/data/types.ts`.
   - Localizar los textos de `src/data/profile.ts`.
   - Mantener email, GitHub, LinkedIn y ubicación como datos compartidos.

5. **Localizar stack y experiencia.**
   - Reorganizar `src/data/stack.ts` en los seis grupos acordados.
   - Conservar las 41 tecnologías.
   - Añadir las traducciones de las cinco experiencias sin eliminar Liid-LAB.

6. **Localizar formación y crear proyectos curados.**
   - Adaptar `src/data/certifications.ts`.
   - Crear `src/data/projects.ts` con los cuatro proyectos y URLs verificadas.

7. **Actualizar navegación y encabezados.**
   - Adaptar `Navigation.tsx` y `SectionHeading.tsx` al diseño de la referencia.
   - Incluir Formación y Blog.
   - Mantener los enlaces ES/EN como navegación entre `/es` y `/en`.
   - Conservar la navegación móvil reducida a marca e idioma.

8. **Construir el hero.**
   - Reproducir el chip de disponibilidad, encabezado, CTAs y enlaces sociales.
   - Utilizar el texto completo sin los saltos y colores parciales del hero anterior.

9. **Crear la terminal interactiva.**
   - Implementar `TerminalCard.tsx` como componente cliente.
   - Añadir los paneles `profile.ts` y `security.yml`.
   - Gestionar selección, estado oculto y atributos accesibles.

10. **Reconstruir Perfil y Stack.**
    - Adaptar las tarjetas de principios.
    - Implementar la cuadrícula responsive de seis grupos tecnológicos.
    - Mantener la alineación de tarjetas dentro de cada fila.

11. **Reconstruir Experiencia y Proyectos.**
    - Sustituir la línea temporal por la composición editorial de la referencia.
    - Renderizar las cinco experiencias actuales.
    - Adaptar `ProjectGrid.tsx` a los datos curados.
    - Eliminar la llamada a `getGitHubRepos()` de la home.

12. **Reconstruir Formación.**
    - Mantener formación académica y cuatro certificaciones principales.
    - Implementar `AdditionalLearning.tsx`.
    - Mantener los nueve cursos ocultos inicialmente y actualizar `aria-expanded`.

13. **Reconstruir Blog, Contacto y footer.**
    - Presentar el blog como sección estándar con tarjeta y CTA.
    - Crear `CopyEmailButton.tsx`.
    - Gestionar estados de copiado, éxito y error.
    - Mostrar éxito únicamente después de una escritura efectiva.
    - Adaptar el footer minimalista conservando el año dinámico.

14. **Preservar compatibilidad del blog interno.**
    - Mantener las clases utilizadas por listado, estado vacío y artículos.
    - Adaptar sus colores y fuentes a los nuevos tokens sin rediseñar sus páginas.
    - Comprobar que la nueva navegación funciona también desde el blog.

15. **Ejecutar verificaciones técnicas.**
    - `npm run lint`
    - `npx tsc --noEmit`
    - `npm run build`
    - Corregir cualquier error antes de la validación visual.

16. **Validar con Playwright MCP.**
    - Abrir `references/code.html` y capturar la referencia.
    - Comparar `/es` y `/en` a `1440×900` y `390×844`.
    - Esperar la carga de fuentes antes de capturar.
    - Guardar capturas en `playwright/reference/`, `playwright/actual/` y `playwright/sections/`.
    - Comparar secciones compartidas, tokens, tipografía, espaciado, wrapping y responsive.
    - Probar pestañas, cursos, portapapeles, anclas y cambio de idioma.
    - Probar también el estado de error del portapapeles.
    - Verificar que no exista desbordamiento horizontal ni errores de consola.
    - Realizar smoke checks de `/es/blog` y `/en/blog`.

17. **Registrar las evidencias finales.**
    - Crear `playwright/reports/paridad.md`.
    - Enlazar capturas, diferencias corregidas y resultados de cada comprobación.
    - No presentar la implementación como terminada si Playwright MCP no está disponible o alguna comprobación falla.

## Criterios de aceptación

- [x] `/` continúa redirigiendo a `/es`.
- [x] `/es` y `/en` renderizan sin errores de consola.
- [x] La home utiliza exclusivamente el tema oscuro.
- [x] Los colores y fuentes coinciden con los tokens de la referencia.
- [x] Wix Madefor Display se usa en títulos principales.
- [x] Instrument Sans se usa en cuerpo, títulos de tarjetas y etiquetas.
- [x] Source Code Pro se usa en textos monoespaciados.
- [x] La home contiene Inicio, Perfil, Stack, Experiencia, Proyectos, Formación, Blog y Contacto.
- [x] La navegación incluye Formación y Blog.
- [x] Las cinco experiencias actuales están presentes, incluida Liid-LAB.
- [x] El stack contiene seis tarjetas y las 41 tecnologías actuales.
- [x] Backend & Real-Time incluye WebSockets.
- [x] Los cuatro proyectos enlazan a sus repositorios reales.
- [x] La home no realiza solicitudes a la API de GitHub.
- [x] Todos los textos de interfaz y contenido cambian correctamente entre `/es` y `/en`.
- [x] Los nombres oficiales de tecnologías y certificaciones permanecen intactos.
- [x] La terminal muestra inicialmente `profile.ts`.
- [x] Al seleccionar `security.yml` se oculta el perfil y aparecen los controles de seguridad.
- [x] La formación complementaria está oculta inicialmente.
- [x] El desplegable muestra exactamente nueve cursos y actualiza `aria-expanded`.
- [x] El copiado exitoso cambia temporalmente la etiqueta a “¡Copiado!” o “Copied!”.
- [x] Un fallo del portapapeles muestra un error y nunca un falso éxito.
- [x] El correo principal utiliza `mailto:estrada.rj@outlook.com`.
- [x] Los enlaces externos usan las URLs reales de GitHub y LinkedIn.
- [x] La sección de blog de la home enlaza a la ruta localizada correspondiente.
- [x] `/es/blog` y `/en/blog` siguen mostrando su contenido o estado vacío.
- [x] Los enlaces de navegación funcionan también desde las páginas del blog.
- [x] Las animaciones respetan `prefers-reduced-motion`.
- [x] No existe desbordamiento horizontal a `390px`.
- [x] Las cuatro combinaciones de idioma y viewport tienen capturas de referencia y resultado.
- [x] Las secciones compartidas superan la comparación visual por sección.
- [x] Las diferencias de altura causadas por contenido adicional están documentadas.
- [x] Las interacciones pasan en desktop y móvil.
- [x] `playwright/reports/paridad.md` contiene las evidencias finales.
- [x] `npm run lint` termina con código cero.
- [x] `npx tsc --noEmit` termina con código cero.
- [x] `npm run build` termina con código cero.
- [x] No se presenta una entrega final sin validación de Playwright MCP.

## Decisiones tomadas y descartadas

- **Sí:** conservar el contenido profesional actual y adaptar su presentación.
- **No:** copiar literalmente la home y eliminar Liid-LAB o el blog.
- **Sí:** cuatro proyectos curados como excepción al contenido dinámico actual.
- **No:** placeholders de GitHub, porque producirían enlaces incorrectos.
- **Sí:** mantener `src/lib/github.ts` para uso futuro, pero sin consumirlo desde la home.
- **No:** estrellas dinámicas, porque reintroducirían variabilidad y dependencia de red.
- **Sí:** `/es` y `/en` completamente localizados.
- **No:** reproducir la traducción parcial del botón de la referencia.
- **Sí:** tema oscuro fijo para reproducir el estado entregado.
- **No:** añadir un selector de tema ausente de la referencia.
- **Sí:** Tailwind CSS con PostCSS y configuración CSS-first mediante `@theme`.
- **No:** cargar Tailwind mediante CDN ni trasladar literalmente su configuración legacy.
- **Sí:** seis tarjetas de stack con todas las tecnologías actuales.
- **No:** siete tarjetas con una fila final desequilibrada.
- **No:** reducir tecnologías únicamente para obtener una densidad idéntica.
- **Sí:** contenido bilingüe separado por dominio dentro de `src/data/`.
- **No:** ampliar el objeto `copy` hasta concentrar todo el portfolio en `page.tsx`.
- **Sí:** blog en la home como sección estándar con CTA.
- **No:** rediseñar el blog interno dentro de esta spec.
- **Sí:** feedback de portapapeles basado en el resultado real.
- **No:** confirmar un copiado cuando la operación ha fallado.
- **Sí:** paridad visual por sección, tokens y comportamiento responsive.
- **No:** exigir diferencia cero de píxeles en páginas que contienen secciones adicionales.
- **Sí:** Playwright MCP como bloqueo obligatorio de entrega.
- **No:** sustituirlo por scripts locales de Playwright.

## Riesgos identificados

| Riesgo | Mitigación |
| --- | --- |
| Playwright MCP no está disponible | La entrega permanece bloqueada y se informa explícitamente del requisito pendiente. |
| Las fuentes o iconos externos tardan en cargar | Esperar `document.fonts.ready` antes de capturar y revisar que los iconos no aparezcan como texto. |
| El contenido adicional altera la altura de las secciones | Comparar por sección y documentar las diferencias esperadas. |
| Las traducciones inglesas producen nuevos saltos de línea | Validar `/en` en ambos viewports, no solo `/es`. |
| Tailwind Preflight afecta al blog existente | Conservar selectores de compatibilidad y ejecutar smoke checks de ambas rutas. |
| El navegador deniega acceso al portapapeles | Gestionar el rechazo y validar el mensaje de error. |
| Las estrellas estáticas quedan desactualizadas | Tratarlas como parte del contenido curado y actualizarlas manualmente en `src/data/projects.ts`. |

## Lo que **no** incluye esta spec

- Tema claro conmutable.
- Rediseño del blog interno.
- Proyectos cargados dinámicamente.
- Backend de contacto.
- Nuevas publicaciones.
- Menú móvil adicional.
- Eliminación de la integración de GitHub conservada para uso futuro.
- Entrega sin evidencias de Playwright MCP.
