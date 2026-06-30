"use client";

import Link from "next/link";
import {
  Activity,
  Bone,
  Zap,
  PersonStanding,
  Footprints,
  Laptop,
  HelpCircle,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { painAreas } from "@/lib/data";
import { useLang } from "@/lib/i18n";

const icons: Record<string, LucideIcon> = {
  neck: Activity,
  "upper-back": Bone,
  "lower-back": Bone,
  sciatica: Zap,
  hip: PersonStanding,
  knee: Footprints,
  office: Laptop,
  "not-sure": HelpCircle,
};

export function Conditions() {
  const { t } = useLang();
  return (
    <section id="conditions" className="scroll-mt-20 py-20">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={t("เรารักษาอะไรบ้าง", "What we treat")}
          title={t("บอกเราว่าคุณปวดตรงไหน", "Tell us where it hurts")}
          subtitle={t(
            "เลือกบริเวณที่ปวด แล้วเราจะจับคู่คุณกับแพทย์เฉพาะทางที่เหมาะที่สุด",
            "Pick the area that bothers you and we'll match you with the right specialist.",
          )}
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {painAreas.map((area, i) => {
            const Icon = icons[area.id] ?? HelpCircle;
            return (
              <Reveal key={area.id} delay={i * 0.04}>
                <Link
                  href={`/book?area=${area.id}`}
                  className="group flex h-full flex-col gap-3 rounded-2xl border border-ink-100 bg-white p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="size-5" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-bold text-ink-900">{t(area.labelTh, area.labelEn)}</h3>
                    <p className="text-sm leading-snug text-ink-500">
                      {t(area.descTh, area.descEn)}
                    </p>
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-brand-600 opacity-0 transition-opacity group-hover:opacity-100">
                    {t("จองคิว", "Book")}
                    <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
