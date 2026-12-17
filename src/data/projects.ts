import type { FeaturedProject } from "./types";

/**
 * Proyectos curados de la home. Descripciones y tecnologías según la
 * referencia; URLs reales verificadas. Las estrellas son estáticas y se
 * actualizan manualmente (decisión de la spec: sin consultas dinámicas).
 */
export const projects: FeaturedProject[] = [
  {
    category: {
      es: "API & ARCHITECTURE",
      en: "API & ARCHITECTURE",
    },
    title: "Event Manager API",
    description: {
      es: "Servicio RESTful en TypeScript para gestión de eventos con validación de esquemas, autenticación JWT y control de acceso por roles.",
      en: "RESTful TypeScript service for event management with schema validation, JWT authentication, and role-based access control.",
    },
    technologies: "TypeScript · Node.js · PostgreSQL",
    repositoryUrl: "https://github.com/javierestrada26/event-manager-api",
    stars: 1,
  },
  {
    category: {
      es: "AUTOMATION & WEBHOOKS",
      en: "AUTOMATION & WEBHOOKS",
    },
    title: "GitHub Webhooks + Discord",
    description: {
      es: "Integración orientada a eventos con verificación criptográfica de firmas HMAC y alertas en tiempo real hacia canales de Discord.",
      en: "Event-driven integration with cryptographic HMAC signature verification and real-time alerts to Discord channels.",
    },
    technologies: "TypeScript · Express · Webhooks",
    repositoryUrl: "https://github.com/javierestrada26/github-webhooks",
    stars: 1,
  },
  {
    category: {
      es: "CLEAN ARCHITECTURE",
      en: "CLEAN ARCHITECTURE",
    },
    title: "Clean Backend Template",
    description: {
      es: "Arquitectura hexagonal en capas (dominio, aplicación e infraestructura) desacoplada de frameworks y preparada para pruebas unitarias.",
      en: "Layered hexagonal architecture (domain, application, and infrastructure) decoupled from frameworks and ready for unit testing.",
    },
    technologies: "TypeScript · SOLID · Docker",
    repositoryUrl: "https://github.com/javierestrada26/clean-backend",
  },
  {
    category: {
      es: "CONTAINERS & GRAPHQL",
      en: "CONTAINERS & GRAPHQL",
    },
    title: "Docker GraphQL Service",
    description: {
      es: "API GraphQL contenerizada con Docker Compose, tipado estricto en TypeScript y configuración multi-entorno lista para despliegue.",
      en: "Containerized GraphQL API with Docker Compose, strict TypeScript typing, and multi-environment configuration ready for deployment.",
    },
    technologies: "TypeScript · GraphQL · Docker",
    repositoryUrl: "https://github.com/javierestrada26/docker-graphql",
  },
];
