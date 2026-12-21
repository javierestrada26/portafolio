"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";

const navItems = {
  es: [
    { label: "Sobre mí", path: "#perfil" },
    { label: "Stack", path: "#stack" },
    { label: "Experiencia", path: "#experiencia" },
    { label: "Proyectos", path: "#proyectos" },
    { label: "Formación", path: "#formacion" },
    { label: "Blog", path: "/blog" },
    { label: "Contacto", path: "#contacto" },
  ],
  en: [
    { label: "About", path: "#perfil" },
    { label: "Stack", path: "#stack" },
    { label: "Experience", path: "#experiencia" },
    { label: "Projects", path: "#proyectos" },
    { label: "Education", path: "#formacion" },
    { label: "Blog", path: "/blog" },
    { label: "Contact", path: "#contacto" },
  ],
} as const;

type NavigationProps = {
  locale: string;
  animateOnMount?: boolean;
};

/**
 * Parámetros de la coreografía de entrada de la navegación (SPEC 03).
 * Entrada breve de 300 ms que arranca antes que el hero; el hero se
 * solapa ~100 ms después (`heroDelay` en `HomeHero.tsx`).
 */
const homeEntranceTiming = {
  navigationDuration: 0.3,
} as const;

/** Cabecera: únicamente opacidad y desplazamiento vertical (12 px). */
const navigationEntrance: Variants = {
  hidden: { opacity: 0, y: -12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: homeEntranceTiming.navigationDuration,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  /* Movimiento reducido: estado final inmediato, sin fade ni desplazamiento. */
  settled: {
    opacity: 1,
    y: 0,
    transition: { duration: 0 },
  },
};

export function Navigation({ locale, animateOnMount = false }: NavigationProps) {
  const es = locale === "es";
  const items = es ? navItems.es : navItems.en;
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.header
      data-home-entrance={animateOnMount ? true : undefined}
      variants={navigationEntrance}
      initial={animateOnMount ? "hidden" : false}
      animate={animateOnMount ? (prefersReducedMotion ? "settled" : "visible") : undefined}
      className="sticky top-0 z-40 border-b border-light-outline-variant/30 dark:border-dark-outline-variant/30 bg-light-surface/95 dark:bg-dark-surface/95"
    >
      <div className="max-w-5xl mx-auto px-page-margin md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center gap-gutter-sm group focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary rounded"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-light-primary/40 dark:border-dark-primary/40 bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-label-sm text-light-primary dark:text-dark-primary transition-colors duration-state-change group-hover:border-dark-primary">
            RE
          </span>
          <span className="font-mono text-label-sm text-light-on-surface dark:text-dark-on-surface tracking-wider">
            RJESTRADA.DEV
          </span>
        </Link>

        <nav
          aria-label={es ? "Navegación principal" : "Main navigation"}
          className="hidden md:flex items-center gap-gutter-md lg:gap-gutter-lg"
        >
          {items.map((item) => (
            <Link
              key={item.label}
              href={`/${locale}${item.path}`}
              className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-light-outline-variant/40 dark:border-dark-outline-variant/40 bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <Link
            href="/es"
            aria-current={es ? "true" : undefined}
            className={
              es
                ? "text-light-primary dark:text-dark-primary"
                : "hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            }
          >
            ES
          </Link>
          <span className="text-light-outline dark:text-dark-outline">/</span>
          <Link
            href="/en"
            aria-current={es ? undefined : "true"}
            className={
              es
                ? "hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
                : "text-light-primary dark:text-dark-primary"
            }
          >
            EN
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
