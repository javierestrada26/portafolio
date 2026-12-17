import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  variant = "stacked",
  className = "mb-12",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  /** Contenido lateral (p. ej. el enlace "Ver todos en GitHub" de Proyectos). */
  action?: ReactNode;
  /** `split` sitúa la descripción/acción a la derecha, como en Stack y Proyectos. */
  variant?: "stacked" | "split";
  className?: string;
}) {
  const eyebrowClass =
    "font-mono text-label-sm text-light-primary dark:text-dark-primary uppercase tracking-wider";
  const titleClass =
    "font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface";

  if (variant === "split") {
    return (
      <div
        className={`flex flex-col md:flex-row md:items-end justify-between gap-gutter-md ${className}`}
      >
        <div className="flex flex-col gap-gutter-sm">
          <span className={eyebrowClass}>{eyebrow}</span>
          <h2 className={titleClass}>{title}</h2>
        </div>
        {action ? (
          action
        ) : description ? (
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
            {description}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-gutter-sm ${className}`}>
      <span className={eyebrowClass}>{eyebrow}</span>
      <h2 className={titleClass}>{title}</h2>
      {description ? (
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
          {description}
        </p>
      ) : null}
    </div>
  );
}
