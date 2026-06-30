import type { ReactNode } from "react";

/**
 * Content is visible by default (no scroll-gated fade — that uniform "fade every section"
 * reflex reads as AI scaffolding and risks shipping blank in headless/hidden-tab renders).
 * Motion on this site is reserved for where it conveys state: the hero load, booking step
 * transitions, hover lifts, the dashboard, and the FAQ accordion.
 */
export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return <div className={className}>{children}</div>;
}
