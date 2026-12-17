import type { LocalizedList } from "./types";

/**
 * Certificaciones principales y formación complementaria.
 *
 * Los nombres oficiales se conservan como nombres propios en ambos
 * idiomas (p. ej. "Manage Kubernetes in Google Cloud", "CCNAv7",
 * "Docker", "NestJS"); en inglés se traduce únicamente el descriptor
 * del curso cuando el título oficial es descriptivo en español.
 */
export const certifications: LocalizedList = {
  es: [
    "Manage Kubernetes in Google Cloud — Skill Badge, Google",
    "Docker: Guía práctica de uso para desarrolladores — DevTalles",
    "NestJS + Microservicios: Aplicaciones escalables y modulares — DevTalles",
    "Carrera Profesional de Analista Junior en Ciberseguridad — Cisco",
  ],
  en: [
    "Manage Kubernetes in Google Cloud — Skill Badge, Google",
    "Docker: A Practical Guide for Developers — DevTalles",
    "NestJS + Microservices: Scalable and Modular Applications — DevTalles",
    "Junior Cybersecurity Analyst Career Path — Cisco",
  ],
};

export const additionalLearning: LocalizedList = {
  es: [
    "OpenCode: Guía Completa",
    "NestJS: Guía Completa",
    "Node.js: De Cero a Experto",
    "React: De cero a experto",
    "TypeScript",
    "React Native",
    "SQL con PostgreSQL",
    "Git + GitHub",
    "CCNAv7: Switching, Routing, and Wireless Essentials",
  ],
  en: [
    "OpenCode: The Complete Guide",
    "NestJS: The Complete Guide",
    "Node.js: From Zero to Expert",
    "React: From Zero to Expert",
    "TypeScript",
    "React Native",
    "SQL with PostgreSQL",
    "Git + GitHub",
    "CCNAv7: Switching, Routing, and Wireless Essentials",
  ],
};
