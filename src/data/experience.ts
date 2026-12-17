import type { LocalizedList, LocalizedText } from "./types";

export type Experience = {
  role: LocalizedText;
  company: string;
  type?: LocalizedText;
  period: LocalizedText;
  location: string;
  achievements: LocalizedList;
};

export const experience: Experience[] = [
  {
    role: {
      es: "Analista de Seguridad de la Información",
      en: "Information Security Analyst",
    } satisfies LocalizedText,
    company: "Coopmego",
    type: {
      es: "Cooperativa financiera",
      en: "Financial cooperative",
    } satisfies LocalizedText,
    period: {
      es: "Octubre 2025 — Abril 2026",
      en: "October 2025 — April 2026",
    } satisfies LocalizedText,
    location: "Loja, Ecuador",
    achievements: {
      es: [
        "Implementé control de acceso basado en roles (RBAC) en el sistema financiero COBIS, gestionando credenciales de más de 100 usuarios y reduciendo los riesgos de acceso no autorizado en un 95%.",
        "Resolví más de 40 incidencias de permisos en sistemas unificados internos, con un tiempo de respuesta promedio inferior a una hora.",
        "Administré el ciclo de vida de identidades y accesos: provisión, cambios de rol y desactivación.",
        "Apliqué principios de mínimo privilegio, segregación de funciones y trazabilidad de accesos.",
      ],
      en: [
        "Implemented role-based access control (RBAC) in the COBIS financial system, managing credentials for more than 100 users and reducing unauthorized access risks by 95%.",
        "Resolved more than 40 permission incidents in internal unified systems, with an average response time under one hour.",
        "Managed the identity and access lifecycle: provisioning, role changes, and deactivation.",
        "Applied least privilege, separation of duties, and access traceability principles.",
      ],
    } satisfies LocalizedList,
  },
  {
    role: {
      es: "Pasante",
      en: "Intern",
    } satisfies LocalizedText,
    company: "Funeraria Jaramillo",
    period: {
      es: "Agosto 2023 — Octubre 2023",
      en: "August 2023 — October 2023",
    } satisfies LocalizedText,
    location: "Loja, Ecuador",
    achievements: {
      es: [
        "Contribuí en pruebas de migración de datos entre sistemas ERP (ERPNext y PostgreSQL), reduciendo en un 80% los riesgos de pérdida de información.",
      ],
      en: [
        "Contributed to data migration testing between ERP systems (ERPNext and PostgreSQL), reducing information loss risks by 80%.",
      ],
    } satisfies LocalizedList,
  },
  {
    role: {
      es: "Desarrollador Web — Pasante",
      en: "Web Developer — Intern",
    } satisfies LocalizedText,
    company: "Universidad Técnica Particular de Loja (XR-LAB)",
    period: {
      es: "Abril 2022 — Febrero 2023",
      en: "April 2022 — February 2023",
    } satisfies LocalizedText,
    location: "Loja, Ecuador",
    achievements: {
      es: [
        "Diseñé y desarrollé un sistema web para la gestión de asistencia de laboratorio, reduciendo el tiempo de registro manual en un 60% (de 30 a 12 minutos diarios).",
        "Implementé autenticación con Firebase Authentication (JWT) y consultas en tiempo real con Firestore.",
      ],
      en: [
        "Designed and developed a web system for laboratory attendance management, reducing manual registration time by 60% (from 30 to 12 minutes daily).",
        "Implemented authentication with Firebase Authentication (JWT) and real-time queries with Firestore.",
      ],
    } satisfies LocalizedList,
  },
  {
    role: {
      es: "Pasante — Soporte Técnico / HelpDesk",
      en: "Intern — Technical Support / HelpDesk",
    } satisfies LocalizedText,
    company: "Coopmego",
    period: {
      es: "Octubre 2020 — Marzo 2021",
      en: "October 2020 — March 2021",
    } satisfies LocalizedText,
    location: "Loja, Ecuador",
    achievements: {
      es: [
        "Colaboré en la implementación de GLPI y en el desarrollo de la primera versión del sistema HelpDesk interno.",
        "Diseñé diagramas de flujo para la atención de tickets y procesos de asignación y resolución de incidencias.",
        "Elaboré un manual de usuario para facilitar la adopción del sistema.",
      ],
      en: [
        "Collaborated on implementing GLPI and developing the first version of the internal HelpDesk system.",
        "Designed flowcharts for ticket handling and incident assignment and resolution processes.",
        "Prepared a user manual to ease system adoption.",
      ],
    } satisfies LocalizedList,
  },
  {
    role: {
      es: "Pasante",
      en: "Intern",
    } satisfies LocalizedText,
    company: "Universidad Técnica Particular de Loja (Liid-LAB)",
    period: {
      es: "Octubre 2018 — Agosto 2020",
      en: "October 2018 — August 2020",
    } satisfies LocalizedText,
    location: "Loja, Ecuador",
    achievements: {
      es: [
        "Desarrollé múltiples MVPs de sistemas web y móviles para áreas de Derecho, Bioquímica y Farmacia.",
      ],
      en: [
        "Developed multiple MVPs of web and mobile systems for the Law, Biochemistry, and Pharmacy departments.",
      ],
    } satisfies LocalizedList,
  },
];
