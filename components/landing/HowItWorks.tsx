"use client";

import { CalendarCheck, Stethoscope, HeartPulse, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useLang } from "@/lib/i18n";

export function HowItWorks() {
  const { t } = useLang();
  const steps: { icon: LucideIcon; title: string; body: string }[] = [
    {
      icon: CalendarCheck,
      title: t("จองออนไลน์ใน 2 นาที", "Book online in 2 minutes"),
      body: t(
        "เลือกอาการ แพทย์ และเวลาที่สะดวก ไม่ต้องโทรหรือรอสาย",
        "Choose your symptom, doctor, and a time that works — no phone calls or waiting on hold.",
      ),
    },
    {
      icon: Stethoscope,
      title: t("พบแพทย์เฉพาะทาง", "Meet a specialist"),
      body: t(
        "ประเมินอาการ อ่านผล MRI/X-ray และวางแผนการรักษาแบบตรงไปตรงมา",
        "Get assessed, review your MRI/X-ray, and receive a straight, honest treatment plan.",
      ),
    },
    {
      icon: HeartPulse,
      title: t("ฟื้นตัวพร้อมแผนดูแล", "Recover with a plan"),
      body: t(
        "ติดตามระดับความปวดและโปรแกรมฟื้นฟูของคุณได้ในแดชบอร์ดผู้ป่วย",
        "Track your pain level and rehab program in your own patient dashboard.",
      ),
    },
  ];

  return (
    <section id="how" className="scroll-mt-20 bg-white py-20">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow={t("ขั้นตอนง่าย ๆ", "Simple steps")}
          title={t("จากความปวด สู่การฟื้นตัว ใน 3 ขั้นตอน", "From pain to recovery in 3 steps")}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <div className="relative flex h-full flex-col gap-4 rounded-3xl border border-ink-100 bg-ink-50/50 p-7">
                <span className="absolute right-6 top-6 text-5xl font-extrabold text-brand-100">
                  {i + 1}
                </span>
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-white shadow-soft">
                  <s.icon className="size-6" />
                </span>
                <h3 className="text-lg font-bold text-ink-900">{s.title}</h3>
                <p className="text-pretty leading-relaxed text-ink-500">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
