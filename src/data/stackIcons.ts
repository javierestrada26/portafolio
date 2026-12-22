import type { IconType } from "react-icons";
import {
  SiAngular,
  SiCss,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGooglecloud,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiKubernetes,
  SiMongodb,
  SiMongoose,
  SiNestjs,
  SiNodedotjs,
  SiOpencode,
  SiPostgresql,
  SiPrisma,
  SiRailway,
  SiReact,
  SiRedis,
  SiRender,
  SiTypescript,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import {
  ArrowLeftRight,
  Blocks,
  Braces,
  BrainCircuit,
  FileCode2,
  KeyRound,
  Layers,
  ListChecks,
  LockKeyhole,
  Network,
  ScanSearch,
  ScrollText,
  ShieldCheck,
  Split,
  UserCog,
} from "lucide-react";
import type { StackTechnologyName } from "./stack";

/**
 * Correspondencia exhaustiva entre cada tecnología del stack y su icono.
 *
 * Tipado como `Record<StackTechnologyName, IconType>`: si se añade una
 * tecnología al stack sin registrar su icono aquí, `npx tsc --noEmit` falla.
 *
 * - Logotipos de marca: set Simple Icons de `react-icons/si`.
 * - Excepción AWS: Font Awesome (`react-icons/fa`); Simple Icons retiró
 *   los logos de Amazon/AWS por no confirmarse el permiso legal.
 * - Conceptos sin logotipo propio: `lucide-react`.
 */
export const stackTechnologyIcons: Record<StackTechnologyName, IconType> = {
  // Backend & Real-Time
  "Node.js": SiNodedotjs,
  NestJS: SiNestjs,
  "Express.js": SiExpress,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  "REST APIs": Braces,
  Microservices: Network,
  "Clean Architecture": Layers,
  SOLID: Blocks,
  WebSockets: ArrowLeftRight,
  // DevOps & Infrastructure
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  Git: SiGit,
  GitHub: SiGithub,
  "GitHub Actions": SiGithubactions,
  Railway: SiRailway,
  Render: SiRender,
  AWS: FaAws,
  "Google Cloud": SiGooglecloud,
  // Security & DevSecOps
  RBAC: ShieldCheck,
  "OAuth 2.0": KeyRound,
  JWT: SiJsonwebtokens,
  "Least Privilege": LockKeyhole,
  "Access Management": UserCog,
  "Separation of Duties": Split,
  "Access Traceability": ScrollText,
  // Databases & Data
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  MongoDB: SiMongodb,
  Mongoose: SiMongoose,
  Redis: SiRedis,
  Firestore: SiFirebase,
  // Frontend Development
  React: SiReact,
  Angular: SiAngular,
  "React Native": SiReact,
  HTML5: SiHtml5,
  CSS3: SiCss,
  // AI-Assisted Development
  OpenCode: SiOpencode,
  "AI-Assisted Development": BrainCircuit,
  "Spec-Driven Development": ListChecks,
  "Technical Specifications": FileCode2,
  "AI Code Validation": ScanSearch,
};
