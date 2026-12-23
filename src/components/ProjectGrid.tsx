import { projects } from "@/data/projects";
import { SpotlightCard } from "@/components/SpotlightCard";

const projectCopy = {
  es: { code: "Código" },
  en: { code: "Code" },
} as const;

function splitTechnologies(value: string): string[] {
  return value
    .split("·")
    .map((item) => item.trim())
    .filter(Boolean);
}

/**
 * Diagrama minimalista de la arquitectura descrita para Products Launcher
 * en `src/data/projects.ts` (5 microservicios NestJS, NATS, Docker Compose y
 * despliegue en AWS EKS con Helm).
 */
function ProductsLauncherDiagram() {
  const nodes = [
    { label: "Client", x: 12, w: 72 },
    { label: "API Gateway", x: 112, w: 102 },
    { label: "5 NestJS", x: 242, w: 94, sub: "Services" },
    { label: "NATS", x: 364, w: 68 },
    { label: "AWS EKS", x: 460, w: 88, sub: "Helm" },
  ];

  return (
    <div className="rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant/30 dark:border-dark-outline-variant/30 p-gutter-md overflow-x-auto">
      <svg
        viewBox="0 0 560 76"
        className="w-full min-w-[460px] h-auto"
        role="img"
        aria-label="Client -> API Gateway -> 5 NestJS Services -> NATS -> AWS EKS (Helm)"
      >
        {nodes.map((node, index) => {
          const isAccent = node.label === "NATS" || node.label === "AWS EKS";
          const next = nodes[index + 1];
          const midY = 38;
          return (
            <g key={node.label}>
              <rect
                x={node.x}
                y={node.sub ? 14 : 20}
                width={node.w}
                height={node.sub ? 48 : 36}
                rx={6}
                fill={isAccent ? "rgba(37, 99, 235, 0.14)" : "rgba(29, 31, 39, 0.9)"}
                stroke={isAccent ? "rgba(180, 197, 255, 0.55)" : "rgba(67, 70, 85, 0.8)"}
                strokeWidth={1}
              />
              <text
                x={node.x + node.w / 2}
                y={node.sub ? 34 : 42}
                textAnchor="middle"
                fill={isAccent ? "#b4c5ff" : "#e1e2ed"}
                fontFamily="var(--font-source-code-pro), monospace"
                fontSize="11"
                fontWeight="500"
              >
                {node.label}
              </text>
              {node.sub ? (
                <text
                  x={node.x + node.w / 2}
                  y={50}
                  textAnchor="middle"
                  fill="#c3c6d7"
                  fontFamily="var(--font-source-code-pro), monospace"
                  fontSize="9.5"
                >
                  {node.sub}
                </text>
              ) : null}
              {next ? (
                <g>
                  <line
                    x1={node.x + node.w + 2}
                    y1={midY}
                    x2={next.x - 6}
                    y2={midY}
                    stroke="#8d90a0"
                    strokeWidth={1.2}
                    strokeDasharray={node.label === "5 NestJS" ? "3 2" : undefined}
                  />
                  <polygon
                    points={`${next.x - 2},${midY} ${next.x - 8},${midY - 3.5} ${next.x - 8},${midY + 3.5}`}
                    fill="#b4c5ff"
                  />
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function ProjectGrid({ locale }: { locale: string }) {
  const lang = locale === "en" ? "en" : "es";
  const t = projectCopy[lang];

  const featured =
    projects.find((project) => project.title === "Products Launcher") ?? projects[0];
  const secondary = projects.filter((project) => project !== featured);

  return (
    <div className="flex flex-col gap-gutter-lg">
      {featured ? (
        <SpotlightCard className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-primary/30 dark:border-dark-primary/30 transition-all duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:bg-light-surface-container dark:hover:bg-dark-surface-container">
          <article className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-center">
              <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary">
                    {featured.category[lang]}
                  </span>
                  {featured.stars != null ? (
                    <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      ★ {featured.stars}
                    </span>
                  ) : null}
                </header>
                <h3 className="font-headline text-headline-lg-mobile md:text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  {featured.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {featured.description[lang]}
                </p>
              </div>
              <div className="lg:col-span-6">
                <ProductsLauncherDiagram />
              </div>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant/30 dark:border-dark-outline-variant/30">
              <div className="flex flex-wrap gap-gutter-xs">
                {splitTechnologies(featured.technologies).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 rounded-sm bg-light-surface-container dark:bg-dark-surface-container font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={featured.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
              >
                <span>{t.code}</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_outward
                </span>
              </a>
            </footer>
          </article>
        </SpotlightCard>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {secondary.map((project) => (
          <SpotlightCard
            key={project.title}
            className="h-full rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-dark-outline-variant/40 transition-all duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
          >
            <article className="h-full p-gutter-lg flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <header className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary">
                    {project.category[lang]}
                  </span>
                  {project.stars != null ? (
                    <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      ★ {project.stars}
                    </span>
                  ) : null}
                </header>
                <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  {project.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {project.description[lang]}
                </p>
              </div>
              <footer className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-light-outline-variant/30 dark:border-dark-outline-variant/30">
                <div className="flex flex-wrap gap-gutter-xs">
                  {splitTechnologies(project.technologies).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 rounded-sm bg-light-surface-container dark:bg-dark-surface-container font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
                >
                  <span>{t.code}</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_outward
                  </span>
                </a>
              </footer>
            </article>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
