# SPEC 02 — Iconos y alineación del stack técnico

> **Estado:** Aprobado
> **Depende de:** SPEC 01
> **Fecha:** 2026-12-17
> **Objetivo:** Añadir un icono monocromo a cada una de las 41 tecnologías del stack y alinear el inicio de sus etiquetas por fila de tarjetas, validando el resultado con Playwright MCP antes de la entrega.

## Alcance

**Incluye:**

- Mostrar un icono junto al nombre de cada una de las 41 entradas del stack en `/es` y `/en`.
- Añadir `react-icons` como dependencia local para los logotipos de marca del set Simple Icons.
- Reutilizar `lucide-react`, ya instalada, para los conceptos sin logotipo propio.
- Crear `src/data/stackIcons.ts` con una correspondencia exhaustiva entre nombre de tecnología e icono.
- Reforzar el tipado de `src/data/stack.ts` para que TypeScript detecte correspondencias incompletas.
- Renderizar iconos monocromos que heredan el color del texto de cada etiqueta.
- Marcar los iconos como decorativos mediante `aria-hidden="true"`, porque el nombre visible ya actúa como etiqueta.
- Alinear verticalmente icono y nombre dentro de cada etiqueta mediante un contenedor `inline-flex`.
- Eliminar `mt-auto` del bloque de tecnologías para que deje de empujarse al fondo de cada tarjeta.
- Reservar una altura común para encabezado y descripción de cada tarjeta a partir de `md`, de modo que la primera línea de tecnologías comience a la misma altura en todas las tarjetas de una misma fila.
- Conservar la presentación actual de etiquetas horizontales que saltan de línea.
- Mantener los seis grupos de stack, las 41 tecnologías y sus traducciones actuales.
- Validar la sección de stack con Playwright MCP en `/es` y `/en` a `1440×900`, `768×1024` y `390×844`.
- Comprobar en la home, como smoke general, que no existan errores de consola ni desbordamiento horizontal.
- Guardar las capturas en `playwright/actual/` y el informe final en `playwright/reports/stack-iconos-alineacion.md`.

**Fuera de alcance:**

- Colores de marca en los logotipos.
- Iconos en las demás secciones de la home (principios, experiencia, proyectos, formación, blog o contacto).
- Iconos en el listado o los artículos del blog.
- Nuevos grupos, tecnologías o cambios de nombres en el stack.
- Cambiar la disposición de las etiquetas a lista vertical o rejilla de dos columnas.
- Rediseñar otras secciones de la home.
- Validación visual completa de toda la home, que corresponde a la SPEC 01.

## Modelo de datos

No se introducen nuevas estructuras de contenido. `technologies` sigue siendo un arreglo de nombres en `src/data/stack.ts`.

Nueva correspondencia en `src/data/stackIcons.ts`:

```ts
import type { IconType } from "react-icons";

export type StackTechnologyName = /* unión de los 41 nombres actuales del stack */;

export const stackTechnologyIcons: Record<StackTechnologyName, IconType> = {
  "Node.js": SiNodedotjs,
  "REST APIs": Braces,
  /* ... una entrada por cada nombre ... */
};
```

`Record<StackTechnologyName, IconType>` obliga a que los 41 nombres tengan icono: si falta uno, `npx tsc --noEmit` falla.

Correspondencia completa:

| Tecnología | Icono | Set |
| --- | --- | --- |
| Node.js | `SiNodedotjs` | Simple Icons |
| NestJS | `SiNestjs` | Simple Icons |
| Express.js | `SiExpress` | Simple Icons |
| TypeScript | `SiTypescript` | Simple Icons |
| JavaScript | `SiJavascript` | Simple Icons |
| REST APIs | `Braces` | Lucide |
| Microservices | `Network` | Lucide |
| Clean Architecture | `Layers` | Lucide |
| SOLID | `Blocks` | Lucide |
| WebSockets | `ArrowLeftRight` | Lucide |
| Docker | `SiDocker` | Simple Icons |
| Kubernetes | `SiKubernetes` | Simple Icons |
| Git | `SiGit` | Simple Icons |
| GitHub | `SiGithub` | Simple Icons |
| GitHub Actions | `SiGithubactions` | Simple Icons |
| Railway | `SiRailway` | Simple Icons |
| Render | `SiRender` | Simple Icons |
| Google Cloud | `SiGooglecloud` | Simple Icons |
| RBAC | `ShieldCheck` | Lucide |
| OAuth 2.0 | `KeyRound` | Lucide |
| JWT | `SiJsonwebtokens` | Simple Icons |
| Least Privilege | `LockKeyhole` | Lucide |
| Access Management | `UserCog` | Lucide |
| Separation of Duties | `Split` | Lucide |
| Access Traceability | `ScrollText` | Lucide |
| PostgreSQL | `SiPostgresql` | Simple Icons |
| Prisma | `SiPrisma` | Simple Icons |
| MongoDB | `SiMongodb` | Simple Icons |
| Mongoose | `SiMongoose` | Simple Icons |
| Redis | `SiRedis` | Simple Icons |
| Firestore | `SiFirebase` | Simple Icons |
| React | `SiReact` | Simple Icons |
| Angular | `SiAngular` | Simple Icons |
| React Native | `SiReact` | Simple Icons |
| HTML5 | `SiHtml5` | Simple Icons |
| CSS3 | `SiCss` | Simple Icons |
| OpenCode | `SiOpencode` | Simple Icons |
| AI-Assisted Development | `BrainCircuit` | Lucide |
| Spec-Driven Development | `ListChecks` | Lucide |
| Technical Specifications | `FileCode2` | Lucide |
| AI Code Validation | `ScanSearch` | Lucide |

Notas de correspondencia:

- `CSS3` usa `SiCss`, el nombre actual del icono en la versión vigente de `react-icons`; `SiCss3` ya no existe.
- `Firestore` reutiliza el logotipo de Firebase y `React Native` el de React, por ser las marcas oficiales disponibles más próximas.
- Los 25 nombres con prefijo `Si` provienen de `react-icons/si`; los 16 restantes de `lucide-react`, ya instalada.
- La disponibilidad de todos los nombres `Si*` está verificada en `react-icons@5.7.0`, y la de todos los iconos de Lucide en la versión `0.468.0` instalada en el proyecto.

## Archivos previstos

**Nuevos:**

- `src/data/stackIcons.ts`
- `playwright/reports/stack-iconos-alineacion.md`

**Modificados:**

- `package.json`
- `package-lock.json`
- `src/data/stack.ts` (únicamente tipado; sin cambios de contenido)
- `src/app/[locale]/page.tsx`
- `src/components/Navigation.tsx` (ampliación de alcance aprobada por el humano durante el Paso 6: el smoke de Playwright detectó 2px de desbordamiento horizontal preexistentes de la SPEC 01 a 768px en `/es`; ajuste mínimo `gap-gutter-md lg:gap-gutter-lg` en los enlaces del nav)

**Conservados sin cambios:**

- Las descripciones y traducciones de `src/data/stack.ts`.
- `src/app/globals.css`, salvo que Playwright detecte un ajuste imprescindible.
- Las demás secciones de la home y del blog.

## Plan de implementación

1. **Añadir la dependencia de iconos.**
   - Instalar `react-icons` y actualizar `package-lock.json`.
   - Comprobar que la aplicación sigue arrancando.

2. **Crear la correspondencia de iconos.**
   - Crear `src/data/stackIcons.ts` con las 41 entradas de la tabla anterior.
   - Derivar `StackTechnologyName` desde los nombres actuales del stack y tipar el mapa como `Record<StackTechnologyName, IconType>`.
   - Verificar con `npx tsc --noEmit` que no falta ninguna correspondencia.

3. **Renderizar los iconos en las etiquetas.**
   - En `src/app/[locale]/page.tsx`, convertir cada etiqueta en un contenedor `inline-flex` con `items-center` y un espacio fijo entre icono y nombre.
   - Renderizar cada icono con tamaño 14px, `shrink-0`, herencia de color y `aria-hidden="true"`.
   - Comprobar que los 41 nombres siguen visibles e íntegros en ambos idiomas.

4. **Alinear el inicio de las tecnologías por fila.**
   - Eliminar `mt-auto` del contenedor de tecnologías.
   - Reservar a partir de `md` una altura común para encabezado (una línea de `text-title-md`) y descripción (dos líneas de `text-body-sm`, 40px), dimensionada para el texto más largo en español e inglés.
   - Conservar altura automática en móvil, donde solo hay una tarjeta por fila.
   - Comprobar que ninguna descripción se recorta en `/es` y `/en`.

5. **Ejecutar las verificaciones técnicas.**
   - `npm run lint`
   - `npx tsc --noEmit`
   - `npm run build`
   - Corregir cualquier error antes de la validación visual.

6. **Validar con Playwright MCP.**
   - Abrir `/es` y `/en` a `1440×900`, `768×1024` y `390×844`.
   - Esperar `document.fonts.ready` antes de capturar.
   - Capturar la sección de stack en las seis combinaciones y guardarlas en `playwright/actual/`.
   - Medir el borde superior del bloque de tecnologías de cada tarjeta y verificar que la diferencia dentro de una misma fila no supere 1px en `1440` y `768`.
   - Verificar que las 41 etiquetas renderizan un SVG visible y que icono y nombre quedan centrados verticalmente.
   - Comprobar como smoke general que la home no tiene errores de consola ni desbordamiento horizontal en las seis combinaciones.

7. **Registrar las evidencias finales.**
   - Crear `playwright/reports/stack-iconos-alineacion.md` con las capturas, las mediciones de alineación y el resultado de cada comprobación.
   - No presentar la entrega como terminada si Playwright MCP no está disponible o alguna comprobación falla.

## Criterios de aceptación

- [ ] Los seis grupos del stack y las 41 tecnologías mantienen sus nombres actuales.
- [ ] Cada una de las 41 etiquetas muestra un SVG visible en `/es` y `/en`.
- [ ] Las 25 entradas de marca usan iconos de Simple Icons y las 16 conceptuales usan Lucide, según la tabla del modelo de datos.
- [ ] Todos los iconos son monocromos y heredan el color del texto de su etiqueta.
- [ ] Todos los iconos llevan `aria-hidden="true"` y el nombre visible permanece como etiqueta accesible.
- [ ] Icono y nombre están centrados verticalmente dentro de cada etiqueta.
- [ ] El bloque de tecnologías ya no está empujado al fondo de la tarjeta (`mt-auto` eliminado).
- [ ] En `1440×900` y `768×1024`, la diferencia de altura del primer bloque de tecnologías entre tarjetas de una misma fila no supera 1px, en `/es` y `/en`.
- [ ] Ninguna descripción se recorta en ninguno de los seis escenarios validados.
- [ ] La presentación sigue siendo de etiquetas horizontales con saltos de línea.
- [ ] No existe desbordamiento horizontal a `390×844`.
- [ ] La home no muestra errores de consola en las seis combinaciones.
- [ ] Existen seis capturas de la sección de stack en `playwright/actual/`.
- [ ] `playwright/reports/stack-iconos-alineacion.md` contiene las mediciones y evidencias finales.
- [ ] `npm run lint` termina con código cero.
- [ ] `npx tsc --noEmit` termina con código cero.
- [ ] `npm run build` termina con código cero.
- [ ] No se presenta una entrega final sin validación de Playwright MCP.

## Decisiones tomadas y descartadas

- **Sí:** un icono para cada una de las 41 entradas, con alternativa temática para los conceptos.
- **No:** limitar los iconos a las marcas o sustituir los conceptos por iconos genéricos exclusivamente.
- **Sí:** `react-icons` como dependencia local para Simple Icons.
- **No:** cargar iconos desde un CDN externo, porque añadiría dependencia de red en cada visita.
- **No:** guardar SVG individuales en `public/`, porque implicaría mantener 41 archivos manuales.
- **Sí:** `lucide-react` para los conceptos, por estar ya instalada y verificada en el proyecto.
- **Sí:** iconos monocromos que heredan el color del texto.
- **No:** colores de marca, porque romperían la sobriedad del tema oscuro de la SPEC 01.
- **Sí:** mapa independiente en `src/data/stackIcons.ts` con `technologies` como arreglo de nombres.
- **No:** convertir cada tecnología en un objeto `{ name, icon }` ni concentrar la correspondencia en `page.tsx`.
- **Sí:** tipado exhaustivo `Record<StackTechnologyName, IconType>` para detectar omisiones en compilación.
- **Sí:** `SiCss` para CSS3, nombre vigente en la versión actual de `react-icons`.
- **Sí:** `SiFirebase` para Firestore y `SiReact` para React Native como logotipos oficiales más próximos.
- **Sí:** inicio común por fila de tarjetas, eliminando `mt-auto` y reservando alturas comunes.
- **No:** conservar los bloques pegados al fondo corrigiendo solo la alineación interna.
- **Sí:** conservar las etiquetas horizontales con salto de línea.
- **No:** lista vertical ni rejilla de dos columnas.
- **Sí:** Playwright MCP como bloqueo obligatorio de entrega, con seis combinaciones de idioma y viewport.
- **Sí (ampliación aprobada por el humano durante el Paso 6):** ajuste mínimo de la Navigation (`gap-gutter-md lg:gap-gutter-lg` en los enlaces) para eliminar 2px de desbordamiento horizontal preexistentes de la SPEC 01 a 768px en `/es`, detectados por el smoke general.
- **No:** repetir la validación visual completa de la SPEC 01 ni revisar secciones no modificadas más allá del smoke general.

## Riesgos identificados

| Riesgo | Mitigación |
| --- | --- |
| Nombres de iconos de Simple Icons cambian entre versiones (como `SiCss3` → `SiCss`) | Versión fijada en `package-lock.json`; disponibilidad verificada en `react-icons@5.7.0` y validada por `npx tsc --noEmit`. |
| Una descripción localizada ocupa más de dos líneas y rompe la altura reservada | Validar `/es` y `/en` en los tres viewports; ajustar la altura común sin recortar texto si Playwright lo detecta. |
| La variedad de trazados hace que algunos logotipos parezcan más pequeños | Tamaño fijo de 14px, `shrink-0` y color heredado en todos los iconos. |
| Playwright MCP no está disponible | La entrega permanece bloqueada y se informa explícitamente del requisito pendiente. |

## Lo que **no** incluye esta spec

- Colores de marca en los iconos.
- Iconos en otras secciones de la home o del blog.
- Nuevas tecnologías, grupos o cambios de nombres en el stack.
- Cambios en la disposición de las etiquetas.
- Rediseño de secciones no relacionadas.
- Entrega sin evidencias de Playwright MCP.
