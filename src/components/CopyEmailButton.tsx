"use client";

import { useEffect, useState } from "react";

type CopyState = "idle" | "success" | "error";

const copyButtonCopy = {
  es: {
    idle: "Copiar correo",
    success: "¡Copiado!",
    error: "No se pudo copiar",
  },
  en: {
    idle: "Copy email",
    success: "Copied!",
    error: "Could not copy",
  },
} as const;

/** Tiempo que permanece visible el feedback antes de volver al estado inicial. */
const RESET_DELAY_MS = 2000;

export function CopyEmailButton({ email, locale }: { email: string; locale: string }) {
  const [state, setState] = useState<CopyState>("idle");
  const lang = locale === "en" ? "en" : "es";
  const t = copyButtonCopy[lang];

  // El éxito solo se anuncia cuando la escritura del portapapeles se
  // completa efectivamente; cualquier rechazo muestra el estado de error.
  const handleCopyClick = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API not available");
      }
      await navigator.clipboard.writeText(email);
      setState("success");
    } catch {
      setState("error");
    }
  };

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), RESET_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [state]);

  return (
    <button
      type="button"
      onClick={handleCopyClick}
      className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high"
    >
      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">content_copy</span>
      <span aria-live="polite">{t[state]}</span>
    </button>
  );
}
