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
      es: "MICROSERVICES & CLOUD",
      en: "MICROSERVICES & CLOUD",
    },
    title: "Products Launcher",
    description: {
      es: "Orquestador de una plataforma de comercio electrónico con cinco microservicios NestJS, comunicación mediante NATS, Docker Compose y despliegue en AWS EKS con Helm.",
      en: "Orchestrator for an e-commerce platform with five NestJS microservices, NATS communication, Docker Compose, and deployment to AWS EKS using Helm.",
    },
    technologies: "NestJS · NATS · Docker · AWS",
    repositoryUrl: "https://github.com/Nest-Microservices-JE/products-launcher",
  },
  {
    category: {
      es: "MOBILE & LOCAL-FIRST",
      en: "MOBILE & LOCAL-FIRST",
    },
    title: "Mis Garantías",
    description: {
      es: "Aplicación multiplataforma para registrar compras, controlar garantías, guardar recibos y programar avisos, con persistencia local, OCR y respaldos sin depender de servidores.",
      en: "Cross-platform app for recording purchases, tracking warranties, storing receipts, and scheduling reminders, with local persistence, OCR, and backups without relying on servers.",
    },
    technologies: "React Native · Expo · SQLite",
    repositoryUrl: "https://github.com/javierestrada26/-guarantees-app",
  },
];
