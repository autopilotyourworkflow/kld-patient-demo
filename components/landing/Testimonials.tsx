"use client";

import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Stars } from "@/components/ui/Stars";
import { testimonials } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export function Testimonials() {
  const { t } = useLang();
  return (
    <section className="py-20">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={t("เสียงจากผู้ป่วย", "Patient stories")}
          title={t("ชีวิตหลังหายปวด", "Life after the pain")}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((tm, i) => (
            <Reveal key={tm.nameEn} delay={i * 0.08}>
              <figure className="flex h-full flex-col gap-4 rounded-3xl border border-ink-100 bg-white p-7 shadow-soft">
                <Quote className="size-7 text-brand-200" />
                <blockquote className="flex-1 text-pretty leading-relaxed text-ink-700">
                  {t(tm.quoteTh, tm.quoteEn)}
                </blockquote>
                <Stars rating={tm.rating} />
                <figcaption className="flex flex-col">
                  <span className="font-bold text-ink-900">{t(tm.nameTh, tm.nameEn)}</span>
                  <span className="text-sm text-ink-500">{t(tm.metaTh, tm.metaEn)}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
