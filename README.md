# Rodrigo Estrada — Portfolio

Portafolio bilingüe (ES/EN) construido con Next.js App Router, TypeScript y CSS personalizado.

## Incluye

- Hero con posicionamiento Backend / DevOps / Security.
- Perfil profesional basado en el CV.
- Stack técnico segmentado por áreas.
- Experiencia profesional y logros.
- Educación, certificaciones y formación complementaria.
- Proyectos cargados desde la API pública de GitHub.
- Blog preparado para publicar artículos MDX.
- Contacto con correo, GitHub y LinkedIn.
- Rutas `/es` y `/en`.

## Ejecutar localmente

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre http://localhost:3000.

## Configuración

- `GITHUB_USERNAME`: opcional; por defecto `javierestrada26`.
- `GITHUB_TOKEN`: opcional, token de GitHub para mejorar el límite de peticiones. Mantenerlo solo en el servidor.
- `NEXT_PUBLIC_SITE_URL`: URL pública del sitio para metadata SEO.

## Blog

Agrega un archivo `content/blog/mi-articulo.mdx` con este formato:

```md
---
title: "Título de la nota"
description: "Resumen breve del artículo."
date: "2026-12-16"
category: "DevOps"
status: "published"
---

## Introducción

Escribe aquí tu nota en Markdown/MDX.
```

Los artículos solo aparecen cuando `status: "published"`. Mantén borradores con `status: "draft"`.

## Proyectos

La sección consulta los repositorios públicos de `javierestrada26` automáticamente. Excluye forks y muestra lenguaje, descripción, estrellas, topics y demo cuando GitHub proporciona esos datos. Para destacar proyectos específicos o agregar estudios de caso, se puede añadir una capa de curación manual en `src/data`.

## Despliegue en Vercel

1. Sube el proyecto a un repositorio de GitHub.
2. Importa el repositorio desde Vercel.
3. Configura `NEXT_PUBLIC_SITE_URL` con el dominio definitivo.
4. Opcionalmente configura `GITHUB_TOKEN` como variable de entorno.
5. Despliega.

## Antes de publicar

- Revisa teléfono, correo, enlaces y nombre.
- Confirma que los resultados y métricas de experiencia pueden publicarse.
- Añade imágenes/capturas propias a los proyectos destacados.
- Sustituye `https://example.com` por el dominio real mediante `NEXT_PUBLIC_SITE_URL`.
- Ejecuta `npm run build` antes de desplegar.
