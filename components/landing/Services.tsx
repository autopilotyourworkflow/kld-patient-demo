"use client";

import { ScanLine, MessagesSquare, Dumbbell, FileSearch, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { services } from "@/lib/data";
import { useLang } from "@/lib/i18n";

const icons: Record<string, LucideIcon> = {
  endoscopic: ScanLine,
  consult: MessagesSquare,
  physio: Dumbbell,
  "second-opinion": FileSearch,
};

export function Services() {
  const { t } = useLang();
  return (
    <section id="services" className="scroll-mt-20 py-20">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          align="left"
          eyebrow={t("บริการของเรา", "Our services")}
          title={t("ดูแลครบ ตั้งแต่ปรึกษา ผ่าตัด จนฟื้นตัว", "Complete care — consult, treat, recover")}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s, i) => {
            const Icon = icons[s.id] ?? ScanLine;
            return (
              <Reveal key={s.id} delay={i * 0.06}>
                <div className="flex h-full items-start gap-4 rounded-3xl border border-ink-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                    <Icon className="size-6" />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-ink-900">{t(s.nameTh, s.nameEn)}</h3>
                      <Badge tone="neutral">{t(s.metaTh, s.metaEn)}</Badge>
                    </div>
                    <p className="text-pretty leading-relaxed text-ink-500">
                      {t(s.descTh, s.descEn)}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
