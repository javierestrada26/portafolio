import type { LocalizedText } from "./types";

export const profile = {
  name: "Rodrigo Javier Estrada Alejandro",
  displayName: "Rodrigo Estrada",
  headline: "Backend Developer · DevOps · Information Security",
  location: "Loja, Ecuador",
  email: "estrada.rj@outlook.com",
  phone: "+593 960752906",
  github: "https://github.com/javierestrada26",
  githubUsername: "javierestrada26",
  linkedin: "https://linkedin.com/in/rjestradaa",
  summary: {
    es: "Ingeniero en Sistemas con base en seguridad de la información y desarrollo backend, orientado a DevOps. Construyo APIs y soluciones con JavaScript/TypeScript, trabajo con contenedores y automatización CI/CD, y aplico controles de seguridad como RBAC, OAuth 2.0 y JWT.",
    en: "Systems Engineer with a background in information security and backend development, oriented toward DevOps. I build APIs and solutions with JavaScript/TypeScript, work with containers and CI/CD automation, and apply security controls like RBAC, OAuth 2.0, and JWT.",
  } satisfies LocalizedText,
  about: {
    es: "Me interesa construir software mantenible y sistemas confiables, conectar el desarrollo con la operación y aplicar seguridad desde el diseño. También exploro AI-Assisted Development y Spec-Driven Development con OpenCode, revisando y validando el código antes de integrarlo.",
    en: "I am interested in building maintainable software and reliable systems, connecting development with operations, and applying security by design. I also explore AI-Assisted Development and Spec-Driven Development with OpenCode, reviewing and validating code before integrating it.",
  } satisfies LocalizedText,
  principles: [
    {
      title: "Backend first",
      description: {
        es: "APIs, servicios desacoplados, arquitectura limpia y mantenibilidad.",
        en: "APIs, decoupled services, clean architecture, and maintainability.",
      } satisfies LocalizedText,
    },
    {
      title: "Automation",
      description: {
        es: "Contenedores, flujos CI/CD y despliegues reproducibles en la nube.",
        en: "Containers, CI/CD workflows, and reproducible cloud deployments.",
      } satisfies LocalizedText,
    },
    {
      title: "Security mindset",
      description: {
        es: "Control de acceso, mínimo privilegio y trazabilidad end-to-end.",
        en: "Access control, least privilege, and end-to-end traceability.",
      } satisfies LocalizedText,
    },
    {
      title: "Continuous learning",
      description: {
        es: "Especificaciones técnicas, validación continua y flujos asistidos por IA.",
        en: "Technical specifications, continuous validation, and AI-assisted workflows.",
      } satisfies LocalizedText,
    },
  ],
  education: {
    degree: {
      es: "Ingeniería en Sistemas Informáticos y Computación",
      en: "Bachelor's Degree in Information Systems and Computing Engineering",
    } satisfies LocalizedText,
    institution: "Universidad Técnica Particular de Loja",
    location: "Loja, Ecuador",
    date: {
      es: "Diciembre 2024",
      en: "December 2024",
    } satisfies LocalizedText,
  },
};
