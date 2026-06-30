"use client";

import { CalendarPlus, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";

export function FinalCta() {
  const { t } = useLang();
  return (
    <section className="py-12">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 px-7 py-14 text-center shadow-lift sm:px-12">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t("อย่าปล่อยให้ความปวดรอ", "Don't let the pain wait")}
            </h2>
            <p className="text-pretty text-lg leading-relaxed text-brand-50">
              {t(
                "จองคิวปรึกษาแพทย์เฉพาะทางวันนี้ ใช้เวลาเพียง 2 นาที",
                "Book a specialist consultation today — it takes just 2 minutes.",
              )}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/book" size="lg" variant="white">
                <CalendarPlus className="size-5" />
                {t("จองคิวเลย", "Book now")}
              </Button>
              <Button href="tel:+6620000000" size="lg" variant="inverse">
                <Phone className="size-5" />
                {t("โทรหาเรา", "Call us")}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
