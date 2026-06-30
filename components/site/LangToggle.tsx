"use client";

import { useLang, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LangToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  const opts: Lang[] = ["th", "en"];
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full bg-ink-100 p-0.5 text-xs font-bold",
        className,
      )}
      role="group"
      aria-label="Language"
    >
      {opts.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn(
            "rounded-full px-2.5 py-1 transition-all duration-200",
            lang === l
              ? "bg-white text-ink-900 shadow-sm"
              : "text-ink-400 hover:text-ink-700",
          )}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
