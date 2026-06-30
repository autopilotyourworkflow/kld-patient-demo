"use client";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { stats } from "@/lib/data";
import { useLang } from "@/lib/i18n";

export function StatsBar() {
  const { t } = useLang();
  return (
    <Container className="-mt-2">
      <Reveal className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft sm:p-8">
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.value} className="flex flex-col items-center text-center">
              <dt className="text-3xl font-extrabold tracking-tight text-brand-600 sm:text-4xl">
                {s.value}
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink-500">
                {t(s.labelTh, s.labelEn)}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Container>
  );
}
