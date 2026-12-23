"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { additionalLearning } from "@/data/certifications";

const additionalLearningCopy = {
  es: { prefix: "Ver formación complementaria", courses: "cursos" },
  en: { prefix: "View additional learning", courses: "courses" },
} as const;

export function AdditionalLearning({ locale }: { locale: string }) {
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const lang = locale === "en" ? "en" : "es";
  const t = additionalLearningCopy[lang];
  const courses = additionalLearning[lang];

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="courses-panel"
        onClick={() => setOpen((previous) => !previous)}
        className="inline-flex items-center gap-2 font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
      >
        <span
          className={`material-symbols-outlined text-[16px] transition-transform duration-card-hover ease-card-hover ${open ? "rotate-180" : "rotate-0"}`}
          aria-hidden="true"
        >
          expand_more
        </span>
        <span>
          {t.prefix} ({courses.length} {t.courses})
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="courses-panel"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: [0.2, 0, 0, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-gutter-md flex flex-wrap gap-gutter-xs">
              {courses.map((course) => (
                <span
                  key={course}
                  className="px-2.5 py-1 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant/30 dark:border-dark-outline-variant/30 font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  {course}
                </span>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
