"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { stack, type StackGroup } from "@/data/stack";
import { stackTechnologyIcons } from "@/data/stackIcons";
import type { Locale } from "@/data/types";

type StackCategoryFilter = "all" | StackGroup["title"];

const stackIcons = ["dns", "deployed_code", "shield", "database", "web", "auto_awesome"] as const;

const filterCopy = {
  es: { all: "Todos", ariaLabel: "Filtrar categorías del stack" },
  en: { all: "All", ariaLabel: "Filter stack categories" },
} as const;

export function StackFilter({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState<StackCategoryFilter>("all");
  const prefersReducedMotion = useReducedMotion();
  const t = filterCopy[locale];

  const categories: { id: StackCategoryFilter; label: string }[] = [
    { id: "all", label: t.all },
    ...stack.map((group) => ({ id: group.title, label: group.title })),
  ];

  const visibleGroups =
    selected === "all"
      ? stack.map((group, index) => ({ group, icon: stackIcons[index] }))
      : stack
          .map((group, index) => ({ group, icon: stackIcons[index] }))
          .filter(({ group }) => group.title === selected);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div
        role="tablist"
        aria-label={t.ariaLabel}
        className="flex flex-wrap items-center gap-2"
      >
        {categories.map((category) => {
          const isActive = selected === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelected(category.id)}
              className={
                isActive
                  ? "relative px-3 py-1.5 rounded-sm font-mono text-label-sm text-light-on-primary-container dark:text-dark-on-primary-container transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
                  : "relative px-3 py-1.5 rounded-sm border border-light-outline-variant/40 dark:border-dark-outline-variant/40 bg-light-surface-container-low dark:bg-dark-surface-container-low font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
              }
            >
              {isActive ? (
                <motion.span
                  layoutId="stack-filter-pill"
                  className="absolute inset-0 rounded-sm bg-light-primary-container dark:bg-dark-primary-container"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 380, damping: 32 }
                  }
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative z-10">{category.label}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        layout={!prefersReducedMotion}
        className={
          selected === "all"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch"
            : "grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch"
        }
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleGroups.map(({ group, icon }) => (
            <motion.article
              key={group.title}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="h-full p-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/40 dark:border-dark-outline-variant/40 flex flex-col gap-gutter-md transition-colors duration-card-hover hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
            >
              <header className="flex items-center justify-between gap-gutter-sm min-h-6">
                <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {group.title}
                </h3>
                <span
                  className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary shrink-0"
                  aria-hidden="true"
                >
                  {icon}
                </span>
              </header>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant min-h-10">
                {group.description[locale]}
              </p>
              <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs mt-auto">
                {group.technologies.map((tech) => {
                  const Icon = stackTechnologyIcons[tech];
                  return (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-gutter-xs px-2 py-1 rounded-sm bg-light-surface-container dark:bg-dark-surface-container font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    >
                      <Icon size={14} className="shrink-0" aria-hidden="true" />
                      {tech}
                    </span>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
