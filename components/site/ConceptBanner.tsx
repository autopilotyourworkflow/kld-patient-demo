"use client";

import { Sparkles } from "lucide-react";
import { useLang } from "@/lib/i18n";

export function ConceptBanner() {
  const { t } = useLang();
  return (
    <div className="bg-ink-900 text-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-center gap-2 px-4 py-1.5 text-center text-[0.72rem] font-medium leading-tight">
        <Sparkles className="size-3.5 shrink-0 text-brand-300" />
        <span className="text-ink-100">
          {t(
            "ตัวอย่างแนวคิด (concept) โดย Chanon (Beam) — ไม่ใช่เว็บไซต์ทางการของ KLD",
            "Concept demo by Chanon (Beam) — an unofficial design concept, not the official KLD site",
          )}
        </span>
      </div>
    </div>
  );
}
