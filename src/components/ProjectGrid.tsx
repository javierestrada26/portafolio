import { projects } from "@/data/projects";

const projectCopy = {
  es: { code: "Código" },
  en: { code: "Code" },
} as const;

export function ProjectGrid({ locale }: { locale: string }) {
  const lang = locale === "en" ? "en" : "es";
  const t = projectCopy[lang];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
      {projects.map((project) => (
        <article
          key={project.title}
          className="h-full p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col justify-between gap-gutter-lg transition-all duration-card-hover ease-card-hover hover:-translate-y-0.5 hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
        >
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
          <footer className="flex items-center justify-between pt-gutter-md border-t border-light-outline-variant/30 dark:border-dark-outline-variant/30">
            <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {project.technologies}
            </span>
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
      ))}
    </div>
  );
}
