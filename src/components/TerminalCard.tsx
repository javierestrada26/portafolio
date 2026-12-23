"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type TerminalTab = "profile" | "security";

const terminalCopy = {
  es: {
    tablistLabel: "Paneles de la terminal",
    status: "operativo",
    whoami: "Ingeniero en Sistemas · Loja, EC",
    securityScope: "IAM en sistema financiero",
  },
  en: {
    tablistLabel: "Terminal panels",
    status: "operational",
    whoami: "Systems Engineer · Loja, EC",
    securityScope: "IAM in financial system",
  },
} as const;

export function TerminalCard({ locale }: { locale: string }) {
  const [activeTab, setActiveTab] = useState<TerminalTab>("profile");
  const prefersReducedMotion = useReducedMotion();
  const t = locale === "en" ? terminalCopy.en : terminalCopy.es;

  const isProfile = activeTab === "profile";
  const activeFileName = isProfile ? "profile.ts" : "security.yml";

  const handleTabsKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveTab((previous) => (previous === "profile" ? "security" : "profile"));
    }
  };

  return (
    <div className="rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant/40 dark:border-dark-outline-variant/40 overflow-hidden">
      {/* Barra de la ventana */}
      <div className="px-gutter-md py-3 border-b border-light-outline-variant/30 dark:border-dark-outline-variant/30 flex items-center justify-between bg-light-surface-container-low/50 dark:bg-dark-surface-container-low/50">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant" aria-hidden="true" />
        </div>
        <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {activeFileName}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-label-sm text-status-online">
          <span className="w-1.5 h-1.5 rounded-full bg-status-online" aria-hidden="true" />
          <span>{t.status}</span>
        </span>
      </div>

      {/* Pestañas */}
      <div
        role="tablist"
        aria-label={t.tablistLabel}
        onKeyDown={handleTabsKeyDown}
        className="px-gutter-md pt-2 border-b border-light-outline-variant/20 dark:border-dark-outline-variant/20 flex items-center gap-gutter-md"
      >
        <button
          type="button"
          role="tab"
          id="term-tab-profile"
          aria-selected={isProfile}
          aria-controls="term-panel-profile"
          tabIndex={isProfile ? 0 : -1}
          onClick={() => setActiveTab("profile")}
          className={
            isProfile
              ? "relative pb-2 font-mono text-label-sm text-light-primary dark:text-dark-primary transition-colors duration-state-change"
              : "relative pb-2 font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
          }
        >
          profile.ts
          {isProfile ? (
            <motion.span
              layoutId="terminal-tab-underline"
              className="absolute left-0 right-0 bottom-0 h-0.5 bg-light-primary dark:bg-dark-primary"
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 420, damping: 34 }
              }
              aria-hidden="true"
            />
          ) : null}
        </button>
        <button
          type="button"
          role="tab"
          id="term-tab-security"
          aria-selected={!isProfile}
          aria-controls="term-panel-security"
          tabIndex={isProfile ? -1 : 0}
          onClick={() => setActiveTab("security")}
          className={
            isProfile
              ? "relative pb-2 font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
              : "relative pb-2 font-mono text-label-sm text-light-primary dark:text-dark-primary transition-colors duration-state-change"
          }
        >
          security.yml
          {!isProfile ? (
            <motion.span
              layoutId="terminal-tab-underline"
              className="absolute left-0 right-0 bottom-0 h-0.5 bg-light-primary dark:bg-dark-primary"
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 420, damping: 34 }
              }
              aria-hidden="true"
            />
          ) : null}
        </button>
      </div>

      {/* Cuerpo de la terminal */}
      <div className="p-gutter-lg font-mono text-mono-md">
        <AnimatePresence mode="wait" initial={false}>
          {isProfile ? (
            <motion.div
              key="profile"
              id="term-panel-profile"
              role="tabpanel"
              aria-labelledby="term-tab-profile"
              className="space-y-1"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.15, ease: [0.2, 0, 0, 1] }}
            >
              <p>
                <span className="text-light-primary dark:text-dark-primary">const</span>{" "}
                <span className="text-light-on-surface dark:text-dark-on-surface">engineer</span> = {"{"}
              </p>
              <p className="pl-4">
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">name:</span>{" "}
                <span className="text-status-online">&quot;Rodrigo Estrada&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">focus:</span>{" "}
                <span className="text-status-online">&quot;Backend &amp; DevOps&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">security:</span>{" "}
                <span className="text-status-online">&quot;by design&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">automation:</span>{" "}
                <span className="text-status-online">&quot;CI/CD &amp; Docker&quot;</span>,
              </p>
              <p className="pl-4">
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">cloud:</span>{" "}
                [<span className="text-status-online">&quot;GCP&quot;</span>, <span className="text-status-online">&quot;AWS&quot;</span>,<span className="text-status-online">&quot;Railway&quot;</span>]
              </p>
              <p>{"};"}</p>
              <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant/20 dark:border-dark-outline-variant/20">
                <p className="text-light-on-surface-variant dark:text-dark-on-surface-variant">$ whoami</p>
                <p className="text-light-primary dark:text-dark-primary">
                  {t.whoami}
                  <span className="terminal-cursor" aria-hidden="true" />
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="security"
              id="term-panel-security"
              role="tabpanel"
              aria-labelledby="term-tab-security"
              className="space-y-1"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.15, ease: [0.2, 0, 0, 1] }}
            >
              <p>
                <span className="text-light-primary dark:text-dark-primary">controls:</span>
              </p>
              <p className="pl-4">
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">access:</span>{" "}
                <span className="text-status-online">RBAC / Least Privilege</span>
              </p>
              <p className="pl-4">
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">auth:</span>{" "}
                <span className="text-status-online">OAuth 2.0 / JWT</span>
              </p>
              <p className="pl-4">
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">audit:</span>{" "}
                <span className="text-status-online">Traceability &amp; SoD</span>
              </p>
              <p>
                <span className="text-light-primary dark:text-dark-primary">experience:</span>
              </p>
              <p className="pl-4">
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">scope:</span>{" "}
                <span className="text-status-online">&quot;{t.securityScope}&quot;</span>
              </p>
              <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant/20 dark:border-dark-outline-variant/20">
                <p className="text-light-on-surface-variant dark:text-dark-on-surface-variant">$ status --check</p>
                <p className="text-light-primary dark:text-dark-primary">
                  All controls verified
                  <span className="terminal-cursor" aria-hidden="true" />
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
