# SPEC 06 — Actualización de proyectos destacados

> **Estado:** Implementado
> **Depende de:** SPEC 01
> **Fecha:** 2026-12-22
> **Objetivo:** Actualizar la sección bilingüe de proyectos destacados para mostrar únicamente Event Manager API, Products Launcher y Mis Garantías, conservando el diseño actual y validando el resultado con Playwright MCP antes de la entrega.

## Alcance

**Incluye:**

- Sustituir la colección curada de `src/data/projects.ts` por exactamente tres proyectos.
- Conservar Event Manager API como primera tarjeta, sin modificar su contenido, URL ni indicador «★ 1».
- Añadir Products Launcher como segunda tarjeta.
- Añadir Mis Garantías como tercera tarjeta.
- Utilizar los títulos «Event Manager API», «Products Launcher» y «Mis Garantías» tanto en `/es` como en `/en`.
- Redactar descripciones breves en español e inglés basadas en los README públicos de los dos repositorios nuevos.
- Mantener las categorías en inglés, en consonancia con las tarjetas actuales.
- Utilizar las URLs de GitHub proporcionadas por el usuario.
- Omitir el indicador de estrellas en los dos proyectos nuevos, que actualmente tienen cero estrellas.
- Conservar el grid, las tarjetas, los estilos y el comportamiento responsive actuales.
- Validar `/es` y `/en` mediante Playwright MCP en desktop, tablet y móvil.
- Ejecutar las verificaciones técnicas antes de la validación visual.
- Guardar capturas en `playwright/actual/proyectos-destacados/`.
- Guardar el informe en `playwright/reports/actualizacion-proyectos-destacados.md`.
- Bloquear la entrega hasta completar correctamente la validación con Playwright MCP.

**Fuera de alcance:**

- Modificar Event Manager API.
- Conservar GitHub Webhooks + Discord, Clean Backend Template o Docker GraphQL Service.
- Cambiar el título, eyebrow o enlace «Ver todos en GitHub» de la sección.
- Rediseñar el grid o hacer que la tercera tarjeta ocupe varias columnas.
- Añadir imágenes, demos, botones adicionales o páginas internas de proyecto.
- Consultar dinámicamente la API de GitHub o actualizar estrellas en tiempo de ejecución.
- Modificar los repositorios enlazados o ejecutar sus aplicaciones.
- Introducir persistencia, CMS, nuevas dependencias o un runner de pruebas automatizadas.
- Alterar otras secciones de la home o revertir cambios existentes ajenos a esta funcionalidad.

## Modelo de datos

No se introduce persistencia ni una estructura de datos nueva.

Se reutiliza `FeaturedProject` de `src/data/types.ts` sin cambios:

```ts
export type FeaturedProject = {
  category: LocalizedText;
  title: string;
  description: LocalizedText;
  technologies: string;
  repositoryUrl: string;
  stars?: number;
};
```

La colección `projects` quedará en este orden:

| Orden | Título | Categoría ES/EN | Tecnologías | Repositorio | Estrellas |
| --- | --- | --- | --- | --- | --- |
| 1 | Event Manager API | API & ARCHITECTURE | TypeScript · Node.js · PostgreSQL | `https://github.com/javierestrada26/event-manager-api` | 1 |
| 2 | Products Launcher | MICROSERVICES & CLOUD | NestJS · NATS · Docker · AWS | `https://github.com/Nest-Microservices-JE/products-launcher` | Sin indicador |
| 3 | Mis Garantías | MOBILE & LOCAL-FIRST | React Native · Expo · SQLite | `https://github.com/javierestrada26/-guarantees-app` | Sin indicador |

El primer elemento conservará íntegramente sus valores actuales.

### Products Launcher

- **ES:** «Orquestador de una plataforma de comercio electrónico con cinco microservicios NestJS, comunicación mediante NATS, Docker Compose y despliegue en AWS EKS con Helm.»
- **EN:** “Orchestrator for an e-commerce platform with five NestJS microservices, NATS communication, Docker Compose, and deployment to AWS EKS using Helm.”
- La propiedad `stars` se omitirá.

El contenido resume el README público: orquestación de cinco microservicios NestJS, comunicación mediante NATS, ejecución local con Docker Compose y despliegue en Amazon EKS mediante Helm.

### Mis Garantías

- **ES:** «Aplicación multiplataforma para registrar compras, controlar garantías, guardar recibos y programar avisos, con persistencia local, OCR y respaldos sin depender de servidores.»
- **EN:** “Cross-platform app for recording purchases, tracking warranties, storing receipts, and scheduling reminders, with local persistence, OCR, and backups without relying on servers.”
- La propiedad `stars` se omitirá.

El contenido resume el README público: aplicación Expo y React Native para gestionar compras y garantías, almacenar recibos, programar recordatorios y conservar los datos localmente mediante SQLite, con OCR y respaldos.

## Archivos previstos

**Modificado:**

- `src/data/projects.ts`

**Nuevas evidencias:**

- `playwright/reports/actualizacion-proyectos-destacados.md`
- Capturas y mediciones bajo `playwright/actual/proyectos-destacados/`

**Sin cambios previstos:**

- `src/components/ProjectGrid.tsx`
- `src/data/types.ts`
- `src/app/[locale]/page.tsx`
- `src/app/globals.css`
- `package.json`
- `package-lock.json`
- `specs/.spec-config.yml`
- Cualquier archivo con cambios previos ajenos a la sección de proyectos

## Plan de implementación

1. **Actualizar la colección curada.**
   - Conservar como primer elemento el objeto actual de Event Manager API sin alteraciones.
   - Eliminar los objetos de GitHub Webhooks + Discord, Clean Backend Template y Docker GraphQL Service.
   - Añadir Products Launcher y Mis Garantías con los valores definidos en el modelo de datos.
   - Mantener `projects` tipado como `FeaturedProject[]` y omitir `stars` en los dos objetos nuevos.
   - No modificar el renderizado ni los estilos de `ProjectGrid.tsx`.

2. **Ejecutar las verificaciones técnicas.**
   - `npm run lint`
   - `npx tsc --noEmit`
   - `npm run build`
   - Corregir cualquier error introducido por este cambio antes de continuar con Playwright.
   - No revertir ni sobrescribir modificaciones previas ajenas a esta spec.

3. **Validar contenido, enlaces y diseño con Playwright MCP.**
   - Abrir `/es` y `/en` a `1440×900`, `768×1024` y `390×844`.
   - Navegar directamente a `#proyectos` y esperar la carga de fuentes antes de capturar.
   - Comprobar que existen exactamente tres tarjetas y que sus títulos aparecen en el orden acordado.
   - Verificar categorías, descripciones y tecnologías en ambos idiomas.
   - Confirmar que los tres proyectos retirados ya no aparecen.
   - Comprobar que solo Event Manager API muestra un indicador de estrellas y que no aparece «★ 0».
   - Verificar los tres `href`, `target="_blank"` y `rel="noopener noreferrer"` en ambos idiomas.
   - Abrir los tres enlaces de código y confirmar que conducen a los repositorios públicos correctos en una pestaña nueva.
   - Confirmar que el grid conserva dos columnas en desktop, con la tercera tarjeta abajo a la izquierda, y una columna en móvil.
   - Comprobar que no existe desbordamiento horizontal ni errores de consola en los seis escenarios.
   - Capturar la sección completa en los seis escenarios.

4. **Registrar las evidencias.**
   - Guardar las capturas en `playwright/actual/proyectos-destacados/`.
   - Documentar resultados, enlaces comprobados y cualquier incidencia en `playwright/reports/actualizacion-proyectos-destacados.md`.
   - No presentar la implementación como terminada si Playwright MCP no está disponible o alguna comprobación falla.

## Criterios de aceptación

- [x] `/es` y `/en` muestran exactamente tres tarjetas de proyectos destacados.
- [x] El orden visible es Event Manager API, Products Launcher y Mis Garantías.
- [x] Event Manager API conserva íntegramente su categoría, descripciones, tecnologías, URL y «★ 1».
- [x] GitHub Webhooks + Discord, Clean Backend Template y Docker GraphQL Service ya no aparecen.
- [x] Products Launcher enlaza a `https://github.com/Nest-Microservices-JE/products-launcher`.
- [x] Mis Garantías enlaza a `https://github.com/javierestrada26/-guarantees-app`.
- [x] Las categorías y tecnologías coinciden con la tabla del modelo de datos.
- [x] Las descripciones españolas e inglesas coinciden con el contenido acordado.
- [x] Los dos proyectos nuevos no muestran indicador de estrellas ni el texto «★ 0».
- [x] Los tres enlaces de código usan `target="_blank"` y `rel="noopener noreferrer"`.
- [x] Los tres enlaces abren sus repositorios públicos correctos en pestañas nuevas.
- [x] El grid conserva dos columnas en desktop y una columna en móvil.
- [x] La tercera tarjeta aparece abajo a la izquierda en desktop, sin ocupar las dos columnas.
- [x] No cambian los estilos de las tarjetas ni otras secciones de la home.
- [x] Los seis escenarios de idioma y viewport no presentan desbordamiento horizontal.
- [x] No aparecen errores de consola en los seis escenarios.
- [x] Existen capturas de `/es` y `/en` en desktop, tablet y móvil.
- [x] Todas las evidencias están dentro de `playwright/`.
- [x] `npm run lint` termina con código cero.
- [x] `npx tsc --noEmit` termina con código cero.
- [x] `npm run build` termina con código cero.
- [x] No se realiza la entrega final sin completar la validación de Playwright MCP.

## Decisiones tomadas y descartadas

- **Sí:** conservar únicamente Event Manager API entre los proyectos actuales.
- **No:** mantener las otras tres tarjetas actuales ni reordenarlas al final.
- **Sí:** Products Launcher en segundo lugar y Mis Garantías en tercero.
- **No:** dar prioridad visual a otro proyecto.
- **Sí:** utilizar «Products Launcher» y «Mis Garantías» como títulos en ambos idiomas.
- **No:** introducir títulos localizados ni cambiar el tipo `FeaturedProject.title`.
- **Sí:** descripciones bilingües resumidas a partir de los README públicos.
- **No:** copiar README completos, inventar funcionalidades o incorporar texto provisional.
- **Sí:** categorías en inglés y listas tecnológicas concisas.
- **No:** ampliar el modelo de contenido para separar cada tecnología.
- **Sí:** omitir los indicadores de cero estrellas y conservar «★ 1» en Event Manager API.
- **No:** mostrar «★ 0» ni consultar estrellas dinámicamente.
- **Sí:** mantener el grid actual y la tercera tarjeta en la segunda fila de desktop.
- **No:** usar tres columnas ni extender la tercera tarjeta a ancho completo.
- **Sí:** modificar solamente la colección estática `src/data/projects.ts`.
- **No:** introducir persistencia, API, CMS o dependencias nuevas.
- **Sí:** validación bilingüe en tres viewports y enlaces reales mediante Playwright MCP como requisito bloqueante.
- **No:** limitar la revisión a una inspección del código ni configurar un runner de tests automatizados.

## Riesgos identificados

| Riesgo | Mitigación |
| --- | --- |
| Las descripciones inglesas o las tecnologías producen desbordamiento | Revisar los seis escenarios y medir el overflow horizontal antes de entregar. |
| Las alturas de contenido generan tarjetas desalineadas | Conservar `items-stretch`, `h-full` y el footer existente, y comprobar visualmente las dos filas. |
| Las estrellas estáticas dejan de reflejar GitHub | Mantener únicamente el valor ya acordado de Event Manager API y omitir el dato en los proyectos nuevos. |
| Un repositorio externo deja de estar disponible | Abrir las tres URLs con Playwright MCP y bloquear la entrega si el destino no corresponde o exige autenticación. |
| Playwright MCP no está disponible | Mantener la entrega bloqueada e informar explícitamente del requisito pendiente. |
| Los cambios previos de otros archivos se pierden durante la implementación | Limitar la edición a `src/data/projects.ts` y no revertir trabajo ajeno. |

## Lo que **no** incluye esta spec

- Cambios en Event Manager API.
- Rediseño del grid o de las tarjetas.
- Imágenes, demos o páginas internas de proyectos.
- Datos dinámicos de GitHub o estrellas actualizadas automáticamente.
- Modificaciones en los repositorios de Products Launcher o Mis Garantías.
- Cambios en otras secciones o en trabajo previo no relacionado.
- Nuevas dependencias, persistencia o runner de pruebas automatizadas.
- Entrega sin evidencias completas de Playwright MCP.
