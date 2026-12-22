import type { LocalizedText } from "./types";

const stackGroups = [
  {
    // Backend Development + Real-Time Communication fusionados (10 tecnologías).
    title: "Backend & Real-Time",
    description: {
      es: "Diseño de APIs, microservicios y comunicación bidireccional.",
      en: "API design, microservices, and bidirectional communication.",
    } satisfies LocalizedText,
    technologies: [
      "Node.js",
      "NestJS",
      "Express.js",
      "TypeScript",
      "JavaScript",
      "REST APIs",
      "Microservices",
      "Clean Architecture",
      "SOLID",
      "WebSockets",
    ],
  },
  {
    title: "DevOps & Infrastructure",
    description: {
      es: "Contenedores, orquestación y pipelines automatizados.",
      en: "Containers, orchestration, and automated pipelines.",
    } satisfies LocalizedText,
    technologies: [
      "Docker",
      "Kubernetes",
      "Git",
      "GitHub",
      "GitHub Actions",
      "Railway",
      "Render",
      "AWS",
      "Google Cloud",
    ],
  },
  {
    title: "Security & DevSecOps",
    description: {
      es: "Gestión de identidades, control de acceso y trazabilidad.",
      en: "Identity management, access control, and traceability.",
    } satisfies LocalizedText,
    technologies: [
      "RBAC",
      "OAuth 2.0",
      "JWT",
      "Least Privilege",
      "Access Management",
      "Separation of Duties",
      "Access Traceability",
    ],
  },
  {
    title: "Databases & Data",
    description: {
      es: "Persistencia relacional, caché distribuido y modelado de datos.",
      en: "Relational persistence, distributed caching, and data modeling.",
    } satisfies LocalizedText,
    technologies: ["PostgreSQL", "Prisma", "MongoDB", "Mongoose", "Redis", "Firestore"],
  },
  {
    title: "Frontend Development",
    description: {
      es: "Interfaces web responsivas y aplicaciones multiplataforma.",
      en: "Responsive web interfaces and multi-platform applications.",
    } satisfies LocalizedText,
    technologies: ["React", "Angular", "React Native", "HTML5", "CSS3"],
  },
  {
    title: "AI-Assisted Development",
    description: {
      es: "Especificaciones técnicas, revisión estricta y validación de código.",
      en: "Technical specifications, strict review, and code validation.",
    } satisfies LocalizedText,
    technologies: [
      "OpenCode",
      "AI-Assisted Development",
      "Spec-Driven Development",
      "Technical Specifications",
      "AI Code Validation",
    ],
  },
] as const;

// Unión de los 42 nombres actuales del stack, derivada de los datos.
export type StackTechnologyName = (typeof stackGroups)[number]["technologies"][number];

export type StackGroup = {
  title: string;
  description: LocalizedText;
  technologies: readonly StackTechnologyName[];
};

export const stack: readonly StackGroup[] = stackGroups;
