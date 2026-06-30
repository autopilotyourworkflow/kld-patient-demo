import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label="Total Pain Solution — home">
      <span className="relative grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-soft transition-transform duration-300 group-hover:scale-105">
        {/* abstract spine / pulse mark */}
        <svg viewBox="0 0 24 24" className="size-5 text-white" fill="none" aria-hidden>
          <path d="M5 13h3l2-7 3 14 2-7h4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[0.95rem] font-extrabold tracking-tight text-ink-900">
            Total Pain Solution
          </span>
          <span className="text-[0.7rem] font-semibold tracking-wide text-brand-600">
            KLD · Spine &amp; Joint Care
          </span>
        </span>
      )}
    </Link>
  );
}
