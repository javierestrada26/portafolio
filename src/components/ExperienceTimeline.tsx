"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { experience } from "@/data/experience";
import type { Locale } from "@/data/types";

export function ExperienceTimeline({ locale }: { locale: Locale }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 40%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative pl-7 md:pl-10">
      {/* Línea base del timeline */}
      <div
        aria-hidden="true"
        className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-px bg-light-outline-variant/35 dark:bg-dark-outline-variant/35"
      />
      {/* Línea de progreso ligada al scroll */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: prefersReducedMotion ? 1 : lineScaleY }}
        className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-px origin-top bg-light-primary dark:bg-dark-primary"
      />

      <div className="flex flex-col gap-10">
        {experience.map((item, index) => {
          const isMostRecent = index === 0;
          return (
            <motion.article
              key={`${item.company}-${item.period.es}`}
              data-scroll-reveal
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                delay: prefersReducedMotion ? 0 : Math.min(index * 0.05, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative grid grid-cols-1 md:grid-cols-12 gap-gutter-md"
            >
              {/* Nodo sobre la línea vertical */}
              <span
                aria-hidden="true"
                className={
                  isMostRecent
                    ? "absolute -left-7 md:-left-10 top-1.5 flex h-[15px] w-[15px] md:h-[19px] md:w-[19px] items-center justify-center rounded-full bg-light-primary/20 dark:bg-dark-primary/20 border border-light-primary dark:border-dark-primary"
                    : "absolute -left-[25px] md:-left-[37px] top-2 h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline"
                }
              >
                {isMostRecent ? (
                  <span className="h-2 w-2 rounded-full bg-light-primary dark:bg-dark-primary" />
                ) : null}
              </span>

              <div className="md:col-span-4 flex flex-col gap-1">
                <time className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {item.period[locale]}
                </time>
                <span className="font-body text-body-sm text-light-primary dark:text-dark-primary">
                  {item.company}
                  {item.type ? ` · ${item.type[locale]}` : ""}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {item.location}
                </span>
              </div>

              <div className="md:col-span-8 flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  {item.role[locale]}
                </h3>
                <ul className="space-y-2 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant list-disc pl-5">
                  {item.achievements[locale].map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
