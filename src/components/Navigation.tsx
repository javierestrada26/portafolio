"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react";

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

const trackedSectionIds = [
  "perfil",
  "stack",
  "experiencia",
  "proyectos",
  "formacion",
  "contacto",
] as const;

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

function buildLocalizedHref(pathname: string | null, targetLocale: "es" | "en"): string {
  if (!pathname) return `/${targetLocale}`;
  if (/^\/(es|en)(?=\/|$)/.test(pathname)) {
    return pathname.replace(/^\/(es|en)(?=\/|$)/, `/${targetLocale}`);
  }
  return `/${targetLocale}`;
}

export function Navigation({ locale, animateOnMount = false }: NavigationProps) {
  const es = locale === "es";
  const items = es ? navItems.es : navItems.en;
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const [menuOpen, setMenuOpen] = useState(false);
  const [activePath, setActivePath] = useState<string | null>(null);

  const isHomeRoute = pathname === `/${locale}` || pathname === `/${locale}/`;
  const isBlogRoute = Boolean(pathname?.startsWith(`/${locale}/blog`));

  // Scroll-spy en la home con IntersectionObserver (SPEC 07).
  useEffect(() => {
    if (!isHomeRoute || typeof IntersectionObserver === "undefined") {
      return;
    }

    const elements = trackedSectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }

        let bestId: string | null = null;
        let bestRatio = 0;
        for (const id of trackedSectionIds) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        setActivePath(bestId ? `#${bestId}` : null);
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [isHomeRoute]);

  // Cierre del menú móvil con Escape o al pasar a viewport de escritorio.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const currentActive = isBlogRoute ? "/blog" : isHomeRoute ? activePath : null;
  const esHref = buildLocalizedHref(pathname, "es");
  const enHref = buildLocalizedHref(pathname, "en");
  const menuLabel = menuOpen
    ? es
      ? "Cerrar menú"
      : "Close menu"
    : es
      ? "Abrir menú"
      : "Open menu";

  return (
    <motion.header
      data-home-entrance={animateOnMount ? true : undefined}
      variants={navigationEntrance}
      initial={animateOnMount ? "hidden" : false}
      animate={animateOnMount ? (prefersReducedMotion ? "settled" : "visible") : undefined}
      className="sticky top-0 z-40 border-b border-light-outline-variant/30 dark:border-dark-outline-variant/30 bg-light-surface/85 dark:bg-dark-surface/85 backdrop-blur-md"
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
          {items.map((item) => {
            const isActive = currentActive === item.path;
            return (
              <Link
                key={item.label}
                href={`/${locale}${item.path}`}
                aria-current={isActive ? (item.path.startsWith("#") ? "location" : "page") : undefined}
                className={
                  isActive
                    ? "relative py-1 font-body text-body-sm text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change"
                    : "relative py-1 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
                }
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-light-primary dark:bg-dark-primary"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-light-outline-variant/40 dark:border-dark-outline-variant/40 bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <Link
              href={esHref}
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
              href={enHref}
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

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuLabel}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline-variant/40 dark:border-dark-outline-variant/40 bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change hover:bg-light-surface-container dark:hover:bg-dark-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.nav
            id="mobile-nav-panel"
            aria-label={es ? "Navegación móvil" : "Mobile navigation"}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.2, 0, 0, 1] }}
            className="md:hidden overflow-hidden border-t border-light-outline-variant/30 dark:border-dark-outline-variant/30 bg-light-surface/95 dark:bg-dark-surface/95"
          >
            <div className="max-w-5xl mx-auto px-page-margin py-gutter-md flex flex-col gap-1">
              {items.map((item) => {
                const isActive = currentActive === item.path;
                return (
                  <Link
                    key={item.label}
                    href={`/${locale}${item.path}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? (item.path.startsWith("#") ? "location" : "page") : undefined}
                    className={
                      isActive
                        ? "px-3 py-2.5 rounded-sm bg-light-surface-container dark:bg-dark-surface-container font-body text-body-md text-light-primary dark:text-dark-primary"
                        : "px-3 py-2.5 rounded-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
                    }
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
