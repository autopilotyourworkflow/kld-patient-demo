"use client";

import { motion } from "motion/react";
import { CalendarPlus, ShieldCheck, Star, CheckCircle2, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useLang } from "@/lib/i18n";

export function Hero() {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-radial-brand" />
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(60%_60%_at_50%_0%,black,transparent)]" />

      <Container className="relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        {/* Copy */}
        <div className="flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge>
              <ShieldCheck className="size-3.5" />
              {t("ผ่าตัดส่องกล้อง แผลเล็กกว่า 1 ซม.", "Endoscopic surgery · sub-1cm incision")}
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl"
          >
            {t("กลับมาใช้ชีวิต ", "Get back to life, ")}
            <span className="text-brand-600">
              {t("โดยไม่มีความเจ็บปวด", "without the pain")}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="max-w-xl text-pretty text-lg leading-relaxed text-ink-500"
          >
            {t(
              "ปรึกษาแพทย์เฉพาะทางกระดูกสันหลังและข้อ จองคิวออนไลน์ใน 2 นาที ผ่าตัดส่องกล้องแผลเล็ก เจ็บน้อย ฟื้นตัวไว",
              "See a spine & joint specialist, book online in 2 minutes, and recover fast with minimally invasive endoscopic care.",
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <Button href="/book" size="lg">
              <CalendarPlus className="size-5" />
              {t("จองคิวปรึกษา", "Book a consultation")}
            </Button>
            <Button href="/#how" variant="secondary" size="lg">
              {t("ดูขั้นตอน", "How it works")}
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="flex items-center gap-3 pt-2"
          >
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-sand-400 text-sand-400" />
              ))}
            </div>
            <span className="text-sm text-ink-500">
              {t("ดูแลผู้ป่วยกว่า 20,000 คน · 4.9/5", "20,000+ patients cared for · 4.9/5")}
            </span>
          </motion.div>
        </div>

        {/* Floating product preview — diagonal stack (no overlap) */}
        <div className="relative mx-auto flex w-full max-w-md flex-col gap-4 lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-sm self-end rounded-3xl border border-ink-100 bg-white p-6 shadow-lift"
          >
            <div className="flex items-center gap-2 text-brand-600">
              <CheckCircle2 className="size-5" />
              <span className="text-sm font-bold">
                {t("ยืนยันการนัดหมายแล้ว", "Appointment confirmed")}
              </span>
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-ink-50 p-3">
              <div className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white">
                TW
              </div>
              <div className="leading-tight">
                <p className="text-sm font-bold text-ink-900">
                  {t("นพ. ธนินทร์ วรกุล", "Dr. Thanin Worakul")}
                </p>
                <p className="text-xs text-ink-500">
                  {t("ศัลยแพทย์กระดูกสันหลัง", "Spine surgeon")}
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-2xl border border-ink-100 px-4 py-3 text-sm">
              <span className="flex items-center gap-2 font-semibold text-ink-800">
                <Clock className="size-4 text-brand-600" />
                {t("พฤหัส 10:30", "Thu 10:30")}
              </span>
              <span className="text-ink-400">{t("กรุงเทพฯ", "Bangkok")}</span>
            </div>
          </motion.div>

          {/* recovery trend card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 w-52 self-start rounded-2xl border border-ink-100 bg-white p-4 shadow-lift"
          >
            <p className="text-xs font-semibold text-ink-500">
              {t("ระดับความปวด", "Pain level")}
            </p>
            <p className="text-2xl font-extrabold text-brand-600">
              -75%
              <span className="ml-1 text-xs font-semibold text-ink-400">
                {t("ใน 2 สัปดาห์", "in 2 weeks")}
              </span>
            </p>
            <svg viewBox="0 0 200 56" className="mt-1 w-full" aria-hidden>
              <polyline
                points="0,8 40,18 80,26 120,36 160,44 200,50"
                fill="none"
                stroke="var(--color-brand-500)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {[
                [0, 8],
                [40, 18],
                [80, 26],
                [120, 36],
                [160, 44],
                [200, 50],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="3" fill="var(--color-brand-600)" />
              ))}
            </svg>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
