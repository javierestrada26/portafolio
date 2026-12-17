"use client";

import { TerminalCard } from "@/components/TerminalCard";
import { profile } from "@/data/profile";
import type { Locale } from "@/data/types";

type HomeHeroProps = {
  locale: Locale;
  availability: string;
  heroTitle: string;
  heroText: string;
  projectsLabel: string;
  contactLabel: string;
};

export function HomeHero({
  locale,
  availability,
  heroTitle,
  heroText,
  projectsLabel,
  contactLabel,
}: HomeHeroProps) {
  return (
    <section id="inicio" className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl pt-16 pb-20 md:pt-24 md:pb-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg animate-enter">
          {/* Chip de disponibilidad */}
          <span className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-dark-outline-variant/40 text-light-on-surface-variant dark:text-dark-on-surface-variant font-mono text-label-sm">
            <span className="w-2 h-2 rounded-full bg-status-online" aria-hidden="true" />
            <span>{availability} · {profile.location}</span>
          </span>

          <div className="flex flex-col gap-gutter-md">
            {/* Etiqueta técnica fija, igual que en la referencia */}
            <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary uppercase tracking-wider">
              BACKEND ENGINEERING · DEVOPS · SECURITY
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              {heroTitle}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
              {heroText}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href={`/${locale}#proyectos`}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span>{projectsLabel}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_outward</span>
            </a>
            <a
              href={`/${locale}#contacto`}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span>{contactLabel}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-sm">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">code</span>
              <span>GitHub</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">work</span>
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">mail</span>
              <span>{profile.email}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 animate-enter-delay-2">
          <TerminalCard locale={locale} />
        </div>
      </div>
    </section>
  );
}
