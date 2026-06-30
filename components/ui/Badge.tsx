import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  tone = "brand",
}: {
  children: ReactNode;
  className?: string;
  tone?: "brand" | "neutral" | "sand";
}) {
  const tones = {
    brand: "bg-brand-50 text-brand-700 ring-brand-600/15",
    neutral: "bg-ink-100 text-ink-700 ring-ink-300/40",
    sand: "bg-sand-100 text-sand-500 ring-sand-400/25",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
