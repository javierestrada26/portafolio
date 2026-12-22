# SPEC 05 — Actualización bilingüe de la sección Sobre mí

> **Estado:** Implementado
> **Depende de:** SPEC 01
> **Fecha:** 2026-12-22
> **Objetivo:** Actualizar el contenido bilingüe de la sección Sobre mí con tres párrafos profesionales y cuatro tarjetas nuevas, conservando su diseño y validando el resultado con Playwright MCP antes de la entrega.

## Alcance

**Incluye:**

- Conservar el eyebrow «Perfil» / «Profile».
- Conservar el título «Ingeniería con mentalidad de sistemas.» / «Systems-minded engineering.».
- Sustituir los dos párrafos actuales por los tres párrafos proporcionados.
- Mantener los tres párrafos como bloques independientes.
- Incorporar traducciones equivalentes para `/en`.
- Sustituir los títulos y descripciones de las cuatro tarjetas.
- Localizar también los títulos de las tarjetas.
- Conservar el grid, estilos, iconos, orden y comportamiento responsive actuales.
- Validar `/es` y `/en` mediante Playwright MCP en seis escenarios.
- Ejecutar las verificaciones técnicas antes de la validación visual.
- Guardar capturas en `playwright/actual/actualizacion-sobre-mi/`.
- Guardar el informe en `playwright/reports/actualizacion-sobre-mi.md`.
- Bloquear la entrega hasta completar correctamente la validación con Playwright MCP.

**Fuera de alcance:**

- Cambiar el eyebrow o el título de la sección.
- Modificar iconos, colores, espaciados, tipografías o diseño de las tarjetas.
- Alterar el hero o cualquier otra sección de la home.
- Añadir animaciones o interacciones nuevas.
- Modificar la navegación, rutas o estructura bilingüe.
- Incorporar un CMS, persistencia o nuevas dependencias.
- Configurar un runner de pruebas automatizadas.

## Modelo de datos

No se introduce persistencia ni una colección externa de contenido.

En `src/data/profile.ts`, `profile.summary` dejará de utilizarse y `profile.about` pasará a ser una colección de tres objetos `LocalizedText`, uno por párrafo.

### Contenido español

1. «Soy Ingeniero en Sistemas por la UTPL. Diseño y desarrollo aplicaciones completas, desde la arquitectura y el modelo de datos hasta el despliegue, pensando en que sean eficientes, escalables y fáciles de mantener.»
2. «Trabajo con backend, web y móvil usando TypeScript, NestJS, React y React Native, con Clean Architecture y microservicios cuando el problema lo justifica.»
3. «Tengo conocimientos en seguridad de la información y los aplico desde el diseño: control de accesos, mínimo privilegio y trazabilidad.»

### Contenido inglés

1. “I am a Systems Engineering graduate from UTPL. I design and develop applications end to end, from architecture and data modeling to deployment, with a focus on efficiency, scalability, and maintainability.”
2. “I work on backend, web, and mobile development using TypeScript, NestJS, React, and React Native, with Clean Architecture and microservices when the problem calls for them.”
3. “I apply my knowledge of information security from the design stage: access control, least privilege, and traceability.”

Cada elemento de `profile.principles` tendrá tanto `title` como `description` en formato `LocalizedText`:

| Idioma | Título | Descripción |
| --- | --- | --- |
| ES | Backend primero | APIs REST y microservicios con NestJS, aplicando Clean Architecture. |
| EN | Backend first | REST APIs and microservices with NestJS, applying Clean Architecture. |
| ES | Automatización | Contenedores, pipelines CI/CD y despliegues reproducibles en la nube. |
| EN | Automation | Containers, CI/CD pipelines, and reproducible cloud deployments. |
| ES | Seguridad desde el diseño | Control de acceso, mínimo privilegio y trazabilidad de accesos. |
| EN | Security by design | Access control, least privilege, and access traceability. |
| ES | Desarrollo con IA | Especificaciones técnicas, OpenCode y revisión del código antes de integrarlo |
| EN | AI-assisted development | Technical specifications, OpenCode, and code review before integration |

`src/app/[locale]/page.tsx` renderizará `profile.about` mediante iteración y utilizará `principle.title[lang]` para los títulos.

## Archivos previstos

**Modificados:**

- `src/data/profile.ts`
- `src/app/[locale]/page.tsx`

**Nuevas evidencias:**

- `playwright/reports/actualizacion-sobre-mi.md`
- Capturas y mediciones bajo `playwright/actual/actualizacion-sobre-mi/`

**Sin cambios previstos:**

- `src/app/globals.css`
- `src/components/Navigation.tsx`
- `src/components/HomeHero.tsx`
- `package.json`
- `package-lock.json`
- `specs/.spec-config.yml`

## Plan de implementación

1. **Sustituir el contenido principal.**
   - Reemplazar `profile.summary` y el antiguo `profile.about` por los tres párrafos localizados.
   - Actualizar el renderizado para mostrar exactamente tres elementos de párrafo.
   - Conservar las clases tipográficas y el contenedor actuales.

2. **Actualizar las cuatro tarjetas.**
   - Localizar `principle.title`.
   - Sustituir títulos y descripciones por el contenido acordado.
   - Renderizar el título correspondiente al idioma activo.
   - Utilizar una clave React estable basada en contenido localizado.
   - Mantener `principleIcons`, el orden y todo el markup visual existente.

3. **Ejecutar las verificaciones técnicas.**
   - `npm run lint`
   - `npx tsc --noEmit`
   - `npm run build`
   - Corregir cualquier error antes de continuar con Playwright.

4. **Validar contenido y diseño con Playwright MCP.**
   - Abrir `/es` y `/en` a `1440×900`, `768×1024` y `390×844`.
   - Navegar directamente a `#perfil`.
   - Comprobar eyebrow, título, tres párrafos y cuatro tarjetas.
   - Verificar los textos españoles e ingleses.
   - Confirmar que los iconos y el diseño permanecen sin cambios.
   - Comprobar que no existe desbordamiento horizontal ni errores de consola.
   - Capturar la sección completa en los seis escenarios.

5. **Registrar las evidencias.**
   - Guardar las capturas en `playwright/actual/actualizacion-sobre-mi/`.
   - Documentar resultados y cualquier incidencia en `playwright/reports/actualizacion-sobre-mi.md`.
   - No presentar la implementación como terminada si Playwright MCP no está disponible o alguna comprobación falla.

## Criterios de aceptación

- [x] `/es` conserva «Perfil» y «Ingeniería con mentalidad de sistemas.».
- [x] `/en` conserva «Profile» y «Systems-minded engineering.».
- [x] La sección muestra exactamente tres párrafos principales.
- [x] Los párrafos españoles coinciden con el texto proporcionado.
- [x] Los párrafos ingleses transmiten el mismo contenido.
- [x] Los dos párrafos antiguos ya no aparecen.
- [x] `/es` muestra «Backend primero», «Automatización», «Seguridad desde el diseño» y «Desarrollo con IA», en ese orden.
- [x] `/en` muestra «Backend first», «Automation», «Security by design» y «AI-assisted development», en ese orden.
- [x] Las cuatro descripciones corresponden al contenido acordado.
- [x] Se conservan los cuatro iconos actuales.
- [x] No cambian el grid, estilos, espaciados ni comportamiento responsive.
- [x] Las demás secciones de la home permanecen sin cambios funcionales o visuales.
- [x] Los seis escenarios de idioma y viewport no presentan desbordamiento horizontal.
- [x] No aparecen errores de consola en los seis escenarios.
- [x] Existen capturas de `/es` y `/en` en desktop, tablet y móvil.
- [x] Todas las evidencias están dentro de `playwright/`.
- [x] `npm run lint` termina con código cero.
- [x] `npx tsc --noEmit` termina con código cero.
- [x] `npm run build` termina con código cero.
- [x] No se realiza la entrega final sin completar la validación de Playwright MCP.

## Decisiones tomadas y descartadas

- **Sí:** conservar los tres párrafos enviados por el usuario.
- **No:** unirlos en un solo párrafo; la indicación posterior prevalece sobre la selección anterior.
- **Sí:** mantener eyebrow y título actuales.
- **No:** reescribir los encabezados de la sección.
- **Sí:** actualizar español e inglés para mantener la paridad bilingüe.
- **No:** dejar `/en` con los principios anteriores.
- **Sí:** modificar únicamente los textos de las tarjetas.
- **No:** rediseñar las tarjetas ni sustituir sus iconos.
- **Sí:** mantener el contenido estático en `src/data/profile.ts`.
- **No:** introducir persistencia, CMS o archivos de mensajes adicionales.
- **Sí:** Playwright MCP como requisito bloqueante de entrega.
- **No:** configurar un runner de tests automatizados dentro de esta spec.

## Riesgos identificados

| Riesgo | Mitigación |
| --- | --- |
| Los nuevos párrafos aumentan la altura de la sección | Revisar desktop, tablet y móvil sin alterar las clases visuales existentes. |
| Los títulos ingleses producen saltos o desbordamientos | Comprobar las tarjetas en los tres viewports y medir el overflow horizontal. |
| La estructura localizada deja claves React ambiguas | Utilizar una clave estable basada en el título localizado. |
| Playwright MCP no está disponible | Mantener la entrega bloqueada e informar del requisito pendiente. |

## Lo que **no** incluye esta spec

- Cambios de diseño, iconos o animaciones.
- Modificaciones fuera de la sección Sobre mí.
- Nuevas dependencias o persistencia.
- Runner de pruebas automatizadas.
- Entrega sin evidencias de Playwright MCP.
