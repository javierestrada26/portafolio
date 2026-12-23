"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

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
  cvLabel: string;
  cvUrl?: string;
};

/**
 * Parámetros de la coreografía de entrada de la home (SPEC 03).
 *
 * `heroDelay` arranca el hero ~100 ms después de la navegación (solapado),
 * `stagger` escalona los siete elementos cada ~70 ms y `distance` fija el
 * desplazamiento vertical entre 12 y 16 px. `navigationDuration` lo consume
 * `Navigation.tsx` y `hydrationFallbackDelay` documenta el seguro de
 * visibilidad de `globals.css` (fallback si la hidratación no llega).
 */
const homeEntranceTiming = {
  navigationDuration: 0.3,
  heroDelay: 0.1,
  stagger: 0.07,
  distance: 16,
  hydrationFallbackDelay: 2,
} as const;

/** Resorte ~amortiguamiento crítico: entrada suave, sin rebote visual evidente. */
const heroEntranceSpring = {
  type: "spring",
  stiffness: 170,
  damping: 26,
} as const;

/** Contenedor orquestador: solo coordina, no se anima a sí mismo. */
const heroEntranceContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: homeEntranceTiming.heroDelay,
      staggerChildren: homeEntranceTiming.stagger,
    },
  },
  /* Movimiento reducido: estado final directo, sin orquestación. */
  settled: {},
};

/** Elemento escalonado: únicamente opacidad y transformación (y de 16 px). */
const heroEntranceItem: Variants = {
  hidden: { opacity: 0, y: homeEntranceTiming.distance },
  visible: {
    opacity: 1,
    y: 0,
    transition: heroEntranceSpring,
  },
  /* Movimiento reducido: estado final inmediato, sin fade ni desplazamiento. */
  settled: {
    opacity: 1,
    y: 0,
    transition: { duration: 0 },
  },
};

export function HomeHero({
  locale,
  availability,
  heroTitle,
  heroText,
  projectsLabel,
  contactLabel,
  cvLabel,
  cvUrl,
}: HomeHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="inicio" className="relative overflow-x-clip">
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[12%] h-[360px] w-[360px] rounded-full bg-dark-primary-container/12 blur-[110px]"
      />
      <div className="relative max-w-5xl mx-auto px-page-margin md:px-gutter-xl pt-16 pb-20 md:pt-24 md:pb-28">
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
        variants={heroEntranceContainer}
        initial="hidden"
        animate={prefersReducedMotion ? "settled" : "visible"}
      >
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
          {/* Chip de disponibilidad */}
          <motion.span
            data-home-entrance
            variants={heroEntranceItem}
            className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-dark-outline-variant/40 text-light-on-surface-variant dark:text-dark-on-surface-variant font-mono text-label-sm"
          >
            <span className="relative inline-flex h-2 w-2 items-center justify-center" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-status-online opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-status-online" />
            </span>
            <span>{availability} · {profile.location}</span>
          </motion.span>

          <div className="flex flex-col gap-gutter-md">
            {/* Etiqueta técnica fija, igual que en la referencia */}
            <motion.span
              data-home-entrance
              variants={heroEntranceItem}
              className="font-mono text-label-sm text-light-primary dark:text-dark-primary uppercase tracking-wider"
            >
              BACKEND ENGINEERING · DEVOPS · SECURITY
            </motion.span>
            <motion.h1
              data-home-entrance
              variants={heroEntranceItem}
              className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance"
            >
              {heroTitle}
            </motion.h1>
            <motion.p
              data-home-entrance
              variants={heroEntranceItem}
              className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty"
            >
              {heroText}
            </motion.p>
          </div>

          <motion.div
            data-home-entrance
            variants={heroEntranceItem}
            className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs"
          >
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
            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface font-label text-label-lg transition duration-state-change ease-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
              >
                <span>{cvLabel}</span>
                <span className="material-symbols-outlined text-[18px] transition-transform duration-state-change ease-state-change motion-safe:group-hover:translate-y-1 motion-safe:group-focus-visible:translate-y-1" aria-hidden="true">download</span>
              </a>
            ) : null}
          </motion.div>

          <motion.div
            data-home-entrance
            variants={heroEntranceItem}
            className="flex flex-wrap items-center gap-gutter-lg pt-gutter-sm"
          >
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
          </motion.div>
        </div>

        <motion.div data-home-entrance variants={heroEntranceItem} className="lg:col-span-5">
          <TerminalCard locale={locale} />
        </motion.div>
      </motion.div>
      </div>
    </section>
  );
}
