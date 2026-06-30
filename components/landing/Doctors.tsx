"use client";

import { Briefcase, Activity, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { doctors } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export function Doctors() {
  const { t } = useLang();
  return (
    <section id="doctors" className="scroll-mt-20 bg-white py-20">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={t("ทีมแพทย์", "Our doctors")}
          title={t("แพทย์เฉพาะทางที่คุณวางใจได้", "Specialists you can trust")}
          subtitle={t(
            "ทีมแพทย์ผู้เชี่ยวชาญด้านกระดูกสันหลังและข้อ มีประสบการณ์ผ่าตัดส่องกล้องหลายพันเคส",
            "A team specialized in spine & joint care, with thousands of endoscopic cases between them.",
          )}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {doctors.map((d, i) => (
            <Reveal key={d.id} delay={i * 0.08}>
              <div className="flex h-full flex-col gap-5 rounded-3xl border border-ink-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-center gap-4">
                  <Avatar initials={d.initials} tint={d.tint} size="md" />
                  <div className="leading-tight">
                    <h3 className="font-bold text-ink-900">{t(d.nameTh, d.nameEn)}</h3>
                    <p className="text-sm text-brand-600">{t(d.titleTh, d.titleEn)}</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-ink-500">{t(d.focusTh, d.focusEn)}</p>
                <div className="flex flex-wrap gap-2 text-xs font-semibold text-ink-600">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-100 px-3 py-1">
                    <Briefcase className="size-3.5 text-brand-600" />
                    {t(`${d.years} ปี`, `${d.years} yrs`)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-100 px-3 py-1">
                    <Activity className="size-3.5 text-brand-600" />
                    {t(`${d.surgeries} เคส`, `${d.surgeries} cases`)}
                  </span>
                </div>
                <Button href={`/book?doctor=${d.id}`} variant="outline" size="sm" className="mt-auto">
                  {t("จองกับแพทย์ท่านนี้", "Book with this doctor")}
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
