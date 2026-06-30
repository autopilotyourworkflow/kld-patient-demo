"use client";

import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BookingWizard } from "./BookingWizard";
import { useLang } from "@/lib/i18n";

export function BookingView() {
  const { t } = useLang();
  return (
    <Container className="py-10 sm:py-14">
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-ink-500 transition-colors hover:text-brand-600"
        >
          <ArrowLeft className="size-4" />
          {t("กลับหน้าแรก", "Back to home")}
        </Link>

        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">
            {t("จองคิวปรึกษา", "Book a consultation")}
          </h1>
          <p className="flex items-center gap-2 text-ink-500">
            <ShieldCheck className="size-4 text-brand-600" />
            {t("ใช้เวลาประมาณ 2 นาที · เปลี่ยนหรือยกเลิกได้ภายหลัง", "About 2 minutes · reschedule anytime")}
          </p>
        </div>

        <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft sm:p-8">
          <BookingWizard />
        </div>
      </div>
    </Container>
  );
}
