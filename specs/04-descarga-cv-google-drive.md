# SPEC 04 — Botón bilingüe de CV con Google Drive

> **Estado:** Implementado
> **Depende de:** SPEC 03
> **Fecha:** 2026-12-21
> **Objetivo:** Añadir al hero un tercer CTA bilingüe y animado que abra en Google Drive el CV correspondiente al idioma activo, validando la implementación con Playwright MCP antes de la entrega.

## Alcance

**Incluye:**

- Añadir un único botón de CV después de «Explorar proyectos» y «Hablemos».
- Mostrar «Descargar CV» en `/es` y «Download CV» en `/en`.
- Abrir el visor de Google Drive en una pestaña nueva.
- Seleccionar la URL según el idioma activo.
- Configurar los enlaces mediante `NEXT_PUBLIC_CV_ES_URL` y `NEXT_PUBLIC_CV_EN_URL`.
- Documentar ambas variables en `.env.example`.
- Ocultar el botón únicamente en el idioma cuya URL falte o esté vacía.
- No sustituir un CV ausente por el del otro idioma.
- Utilizar el estilo secundario delineado del botón «Hablemos».
- Incorporar un icono decorativo de descarga.
- Animar en hover y foco visible una elevación sutil del botón y un desplazamiento descendente suave del icono.
- Desactivar esos movimientos cuando el usuario prefiera movimiento reducido.
- Mantener el nuevo botón dentro del bloque de CTA de la animación inicial existente, sin crear una entrada independiente.
- Conservar el comportamiento responsive actual mediante ajuste y salto de línea de los botones.
- Validar los visores reales de Google Drive con Playwright MCP.
- Guardar evidencias en `playwright/actual/descarga-cv/`.
- Guardar el informe en `playwright/reports/descarga-cv-google-drive.md`.

**Fuera de alcance:**

- Crear, editar o subir los PDF a Google Drive.
- Guardar los CV dentro del repositorio.
- Convertir los enlaces para forzar una descarga directa.
- Añadir dos botones de CV simultáneamente.
- Modificar el destino o estilo de los dos CTA existentes.
- Crear una página interna de currículum.
- Añadir analítica, contador de descargas o persistencia.
- Configurar un runner de tests automatizados.
- Modificar otras secciones de la home o el blog.

## Modelo de datos

No se introduce persistencia ni una nueva colección de contenido.

Se añadirán estas entradas al objeto `copy` de `src/app/[locale]/page.tsx`:

```ts
es: {
  cv: "Descargar CV",
},
en: {
  cv: "Download CV",
},
```

`HomeHero` recibirá dos props adicionales:

```ts
type HomeHeroProps = {
  locale: Locale;
  availability: string;
  heroTitle: string;
  heroText: string;
  projectsLabel: string;
  contactLabel: string;
  cvLabel: string;
  cvUrl?: string;
};
```

La página seleccionará la variable correspondiente al idioma y omitirá el CTA cuando el valor esté vacío.

Las URLs reales se configurarán localmente en `.env.local`; sus valores no se incluirán en la spec ni se confirmarán en Git.

## Archivos previstos

**Modificados:**

- `.env.example`
- `src/app/[locale]/page.tsx`
- `src/components/HomeHero.tsx`

**Configuración local necesaria:**

- `.env.local`, con las dos URLs públicas reales antes de la validación final.

**Nuevas evidencias:**

- `playwright/reports/descarga-cv-google-drive.md`
- Capturas y mediciones bajo `playwright/actual/descarga-cv/`.

**Sin cambios previstos:**

- `src/app/globals.css`
- `src/data/profile.ts`
- `package.json`
- `specs/.spec-config.yml`

## Plan de implementación

1. **Preparar la configuración pública.**
   - Documentar `NEXT_PUBLIC_CV_ES_URL` y `NEXT_PUBLIC_CV_EN_URL` en `.env.example`.
   - Incorporar los enlaces reales a `.env.local`.
   - Mantener la aplicación funcional cuando una o ambas variables estén vacías.

2. **Conectar el contenido bilingüe.**
   - Añadir `cv` a las traducciones ES y EN.
   - Seleccionar la URL correspondiente al idioma.
   - Pasar `cvLabel` y `cvUrl` a `HomeHero`.

3. **Renderizar el tercer CTA.**
   - Colocarlo después de «Hablemos».
   - Renderizarlo solamente cuando exista `cvUrl`.
   - Abrir Drive con `target="_blank"` y `rel="noopener noreferrer"`.
   - Mantener el texto visible como etiqueta accesible y marcar el icono con `aria-hidden="true"`.

4. **Aplicar estilo y animación.**
   - Reutilizar la apariencia delineada y el foco visible de «Hablemos».
   - Añadir la elevación del botón y el desplazamiento descendente del icono en hover y foco visible.
   - Utilizar la duración de transición existente del sistema visual.
   - Neutralizar los desplazamientos con movimiento reducido.
   - Conservar la coreografía de entrada definida en SPEC 03.

5. **Ejecutar las verificaciones técnicas.**
   - `npm run lint`
   - `npx tsc --noEmit`
   - `npm run build`
   - Corregir cualquier error antes de la validación visual.

6. **Validar los enlaces reales con Playwright MCP.**
   - Abrir `/es` y `/en`.
   - Pulsar el CTA en cada idioma.
   - Comprobar que se abre una pestaña nueva y que la original permanece en la home.
   - Confirmar que el visor corresponde al archivo configurado para ese idioma.
   - Verificar que ambos PDF son accesibles públicamente y se muestran en el visor.
   - Registrar cualquier redirección de Drive sin exigir que la URL final sea idéntica carácter por carácter a la compartida.

7. **Validar diseño, interacción y accesibilidad.**
   - Probar ambos idiomas a `1440×900`, `768×1024` y `390×844`.
   - Comprobar orden, textos, icono, foco de teclado, hover y retorno al estado inicial.
   - Confirmar que no hay desbordamiento horizontal ni errores de consola en la home.
   - Emular `prefers-reduced-motion: reduce` y comprobar que el nuevo CTA no ejecuta desplazamientos.
   - Reiniciar el entorno sin una de las variables y verificar que solo se oculta el botón de ese idioma.
   - Repetir la comprobación sin ambas variables.
   - Restaurar las URLs reales antes de las evidencias finales.

8. **Registrar las evidencias.**
   - Guardar capturas de las seis combinaciones de idioma y viewport.
   - Guardar evidencias de hover, foco, movimiento reducido y ambos visores.
   - Documentar los resultados en `playwright/reports/descarga-cv-google-drive.md`.
   - No presentar la entrega como terminada si falta alguna URL real o falla alguna comprobación.

## Criterios de aceptación

- [x] `/es` muestra «Descargar CV» como tercer CTA.
- [x] `/en` muestra «Download CV» como tercer CTA.
- [x] Cada idioma abre su propio PDF de Google Drive.
- [x] El visor se abre en una pestaña nueva con `noopener noreferrer`.
- [x] Ambos visores reales cargan un PDF públicamente accesible.
- [x] La pestaña de la home permanece abierta después de pulsar el CTA.
- [x] Las dos variables están documentadas en `.env.example`.
- [x] Si falta la URL española, se oculta el botón en `/es` sin ocultarlo en `/en` cuando este sí está configurado.
- [x] Si falta la URL inglesa, se oculta el botón en `/en` sin ocultarlo en `/es` cuando este sí está configurado.
- [x] Si faltan ambas URLs, no aparece ningún CTA vacío o deshabilitado.
- [x] El botón utiliza el estilo secundario delineado.
- [x] El icono es decorativo y tiene `aria-hidden="true"`.
- [x] Hover y foco visible elevan sutilmente el botón y desplazan el icono hacia abajo.
- [x] Al terminar hover o foco, el botón y el icono regresan a su posición inicial.
- [x] Con movimiento reducido no se producen esos desplazamientos.
- [x] La animación inicial de SPEC 03 conserva su orden y duración.
- [x] Los seis escenarios de idioma y viewport no presentan desbordamiento horizontal.
- [x] Los dos CTA existentes conservan sus textos, destinos y funcionamiento.
- [x] `npm run lint` termina con código cero.
- [x] `npx tsc --noEmit` termina con código cero.
- [x] `npm run build` termina con código cero.
- [x] El informe y todas las capturas están dentro de `playwright/`.
- [x] No se realiza la entrega final sin la validación de los visores reales mediante Playwright MCP.

## Decisiones tomadas y descartadas

- **Sí:** abrir el visor de Google Drive en otra pestaña.
- **No:** forzar la descarga directa del archivo.
- **Sí:** conservar las etiquetas «Descargar CV» y «Download CV».
- **No:** cambiarlas a «Ver CV» o «View CV».
- **Sí:** variables públicas de entorno para separar configuración y componentes.
- **No:** guardar las URLs en `profile.ts` o dentro de `HomeHero.tsx`.
- **Sí:** ocultar el CTA cuando falta la URL de su idioma.
- **No:** mostrar un botón deshabilitado ni usar el otro idioma como fallback.
- **Sí:** tercer CTA delineado con icono animado.
- **No:** otro CTA primario, enlace discreto, pulso periódico o entrada independiente.
- **Sí:** probar los visores reales con Playwright MCP.
- **No:** limitar la validación a los atributos del enlace ni utilizar URLs ficticias para la entrega.

## Riesgos identificados

| Riesgo | Mitigación |
| --- | --- |
| Los PDF no tienen permisos públicos | Exigir enlaces accesibles sin autenticación y bloquear la entrega si Drive solicita acceso. |
| Drive redirige o modifica la URL compartida | Validar el archivo y visor de destino, no una igualdad literal de toda la URL final. |
| Los cambios de entorno no se reflejan en el servidor activo | Reiniciar el servidor después de cambiar `.env.local` y reconstruir para validar producción. |
| Un solo idioma queda sin CV | Evaluar las variables independientemente y ocultar solo el CTA afectado. |
| La animación del botón interfiere con la entrada de Motion | Animar los elementos internos sin crear otra coreografía y comprobar el resultado con Playwright. |

## Lo que **no** incluye esta spec

- Producción o alojamiento de los PDF.
- Descarga directa forzada.
- Cambios en otros CTA o secciones.
- Persistencia, analítica o backend.
- Runner de pruebas automatizadas.
- Entrega sin URLs reales y evidencias de Playwright MCP.
