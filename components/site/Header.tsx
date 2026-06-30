"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, CalendarPlus, LayoutDashboard } from "lucide-react";
import { Logo } from "./Logo";
import { LangToggle } from "./LangToggle";
import { Button } from "@/components/ui/Button";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Header() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  const nav = [
    { href: "/#how", label: t("ขั้นตอน", "How it works") },
    { href: "/#conditions", label: t("อาการ", "Conditions") },
    { href: "/#doctors", label: t("ทีมแพทย์", "Doctors") },
    { href: "/#faq", label: t("คำถามที่พบบ่อย", "FAQ") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100/80 bg-[var(--background)]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LangToggle />
          <Button href="/dashboard" variant="ghost" size="sm">
            <LayoutDashboard className="size-4" />
            {t("ผู้ป่วย", "Patient")}
          </Button>
          <Button href="/book" size="sm">
            <CalendarPlus className="size-4" />
            {t("จองคิว", "Book")}
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LangToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid size-10 place-items-center rounded-xl text-ink-700 hover:bg-ink-100"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* mobile sheet */}
      <div
        className={cn(
          "grid overflow-hidden border-t border-ink-100 bg-[var(--background)] transition-[grid-template-rows] duration-300 md:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0">
          <div className="flex flex-col gap-1 px-5 py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-semibold text-ink-700 hover:bg-ink-100"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-3">
              <Button href="/dashboard" variant="secondary" size="md" className="flex-1">
                <LayoutDashboard className="size-4" />
                {t("ผู้ป่วย", "Patient")}
              </Button>
              <Button href="/book" size="md" className="flex-1">
                <CalendarPlus className="size-4" />
                {t("จองคิว", "Book")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
