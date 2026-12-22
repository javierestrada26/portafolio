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
  about: [
    {
      es: "Soy Ingeniero en Sistemas por la UTPL. Diseño y desarrollo aplicaciones completas, desde la arquitectura y el modelo de datos hasta el despliegue, pensando en que sean eficientes, escalables y fáciles de mantener.",
      en: "I am a Systems Engineering graduate from UTPL. I design and develop applications end to end, from architecture and data modeling to deployment, with a focus on efficiency, scalability, and maintainability.",
    } satisfies LocalizedText,
    {
      es: "Trabajo con backend, web y móvil usando TypeScript, NestJS, React y React Native, con Clean Architecture y microservicios cuando el problema lo justifica.",
      en: "I work on backend, web, and mobile development using TypeScript, NestJS, React, and React Native, with Clean Architecture and microservices when the problem calls for them.",
    } satisfies LocalizedText,
    {
      es: "Tengo conocimientos en seguridad de la información y los aplico desde el diseño: control de accesos, mínimo privilegio y trazabilidad.",
      en: "I apply my knowledge of information security from the design stage: access control, least privilege, and traceability.",
    } satisfies LocalizedText,
  ],
  principles: [
    {
      title: {
        es: "Backend primero",
        en: "Backend first",
      } satisfies LocalizedText,
      description: {
        es: "APIs REST y microservicios con NestJS, aplicando Clean Architecture.",
        en: "REST APIs and microservices with NestJS, applying Clean Architecture.",
      } satisfies LocalizedText,
    },
    {
      title: {
        es: "Automatización",
        en: "Automation",
      } satisfies LocalizedText,
      description: {
        es: "Contenedores, pipelines CI/CD y despliegues reproducibles en la nube.",
        en: "Containers, CI/CD pipelines, and reproducible cloud deployments.",
      } satisfies LocalizedText,
    },
    {
      title: {
        es: "Seguridad desde el diseño",
        en: "Security by design",
      } satisfies LocalizedText,
      description: {
        es: "Control de acceso, mínimo privilegio y trazabilidad de accesos.",
        en: "Access control, least privilege, and access traceability.",
      } satisfies LocalizedText,
    },
    {
      title: {
        es: "Desarrollo con IA",
        en: "AI-assisted development",
      } satisfies LocalizedText,
      description: {
        es: "Especificaciones técnicas, OpenCode y revisión del código antes de integrarlo",
        en: "Technical specifications, OpenCode, and code review before integration",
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
