"use client";

import type { PointerEvent, ReactNode } from "react";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Contenedor con glow radial sutil que sigue al cursor vía CSS variables,
 * evitando re-renders de React. Solo visible en `@media (hover: hover)` y
 * desactivado bajo `prefers-reduced-motion` (ver `globals.css`).
 */
export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    event.currentTarget.style.setProperty("--spot-x", `${x}px`);
    event.currentTarget.style.setProperty("--spot-y", `${y}px`);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`spotlight-card ${className}`}
    >
      {children}
    </div>
  );
}
