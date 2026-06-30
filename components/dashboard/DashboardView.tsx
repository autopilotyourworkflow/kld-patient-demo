"use client";

import {
  Activity,
  HeartPulse,
  CalendarClock,
  ListChecks,
  MapPin,
  Clock,
  MessageCircle,
  CalendarPlus,
  Stethoscope,
  FileText,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { Reveal } from "@/components/ui/Reveal";
import { PainChart } from "./PainChart";
import { RecoveryPlan } from "./RecoveryPlan";
import { useLang } from "@/lib/i18n";

export function DashboardView() {
  const { t } = useLang();

  const tiles: { icon: LucideIcon; label: string; value: string; tone: string }[] = [
    { icon: HeartPulse, label: t("ความปวดวันนี้", "Pain today"), value: "2 / 10", tone: "text-brand-600" },
    { icon: Activity, label: t("ฟื้นตัว", "Recovery"), value: "75%", tone: "text-brand-600" },
    { icon: CalendarClock, label: t("นัดถัดไป", "Next visit"), value: t("ในอีก 5 วัน", "in 5 days"), tone: "text-ink-900" },
    { icon: ListChecks, label: t("งานวันนี้", "Tasks today"), value: "2 / 5", tone: "text-ink-900" },
  ];

  const history = [
    {
      th: "ผ่าตัดส่องกล้องหมอนรองกระดูก",
      en: "Endoscopic discectomy",
      when_th: "14 วันก่อน",
      when_en: "14 days ago",
      doc: "TW",
    },
    {
      th: "ตรวจติดตามหลังผ่าตัด",
      en: "Post-op follow-up",
      when_th: "7 วันก่อน",
      when_en: "7 days ago",
      doc: "NS",
    },
    {
      th: "กายภาพบำบัด ครั้งที่ 1",
      en: "Physiotherapy, session 1",
      when_th: "3 วันก่อน",
      when_en: "3 days ago",
      doc: "NS",
    },
  ];

  return (
    <Container className="py-10 sm:py-12">
      <div className="flex flex-col gap-8">
        {/* Greeting */}
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">
            {t("สวัสดี คุณสมชาย", "Hello, Somchai")} 👋
          </h1>
          <p className="text-ink-500">
            {t("คุณฟื้นตัวได้ดีมาก ทำตามแผนวันนี้ต่อไปนะ", "You're recovering well — keep going with today's plan.")}
          </p>
        </div>

        {/* Stat tiles */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {tiles.map((tile, i) => (
            <Reveal key={tile.label} delay={i * 0.05}>
              <div className="flex items-center gap-3 rounded-2xl border border-ink-100 bg-white p-4 shadow-soft">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <tile.icon className="size-5" />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-ink-400">{tile.label}</span>
                  <span className={`text-lg font-extrabold ${tile.tone}`}>{tile.value}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* main column */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft">
              <PainChart />
            </div>
            <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft">
              <RecoveryPlan />
            </div>
          </div>

          {/* side column */}
          <div className="flex flex-col gap-6">
            {/* next appointment */}
            <div className="overflow-hidden rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-600 to-brand-700 p-6 text-white shadow-lift">
              <p className="text-sm font-semibold text-brand-50">{t("นัดหมายถัดไป", "Next appointment")}</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="grid size-12 place-items-center rounded-2xl bg-white/15 text-sm font-bold backdrop-blur">
                  TW
                </div>
                <div className="leading-tight">
                  <p className="font-bold">{t("นพ. ธนินทร์ วรกุล", "Dr. Thanin Worakul")}</p>
                  <p className="text-sm text-brand-50">{t("ตรวจติดตามอาการ", "Follow-up review")}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-2 text-sm">
                <span className="flex items-center gap-2">
                  <Clock className="size-4 text-brand-200" />
                  {t("พฤหัสบดี 10:30 น. · ในอีก 5 วัน", "Thursday 10:30 · in 5 days")}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="size-4 text-brand-200" />
                  {t("KLD ทองหล่อ ชั้น 1", "KLD Thonglor, 1st floor")}
                </span>
              </div>
              <div className="mt-5 flex gap-2">
                <Button size="sm" variant="white" className="flex-1">
                  {t("เลื่อนนัด", "Reschedule")}
                </Button>
                <Button size="sm" variant="inverse" className="flex-1">
                  {t("ยกเลิก", "Cancel")}
                </Button>
              </div>
            </div>

            {/* history */}
            <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-soft">
              <h3 className="mb-4 flex items-center gap-2 font-bold text-ink-900">
                <FileText className="size-4 text-brand-600" />
                {t("ประวัติการรักษา", "Visit history")}
              </h3>
              <ul className="flex flex-col gap-3">
                {history.map((h) => (
                  <li key={h.en} className="flex items-center gap-3">
                    <Avatar initials={h.doc} tint="from-ink-500 to-ink-700" size="sm" className="size-9 rounded-xl text-xs" />
                    <div className="flex flex-1 flex-col leading-tight">
                      <span className="text-sm font-semibold text-ink-900">{t(h.th, h.en)}</span>
                      <span className="text-xs text-ink-400">{t(h.when_th, h.when_en)}</span>
                    </div>
                    <Stethoscope className="size-4 text-ink-300" />
                  </li>
                ))}
              </ul>
            </div>

            {/* quick actions */}
            <div className="rounded-3xl border border-ink-100 bg-ink-50/60 p-6">
              <h3 className="font-bold text-ink-900">{t("ต้องการความช่วยเหลือ?", "Need a hand?")}</h3>
              <p className="mt-1 text-sm text-ink-500">
                {t("ทักทีมพยาบาล หรือจองนัดเพิ่มได้เลย", "Message the nurse team or book another visit.")}
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Button href="/book" size="sm" variant="secondary">
                  <CalendarPlus className="size-4" />
                  {t("จองนัดเพิ่ม", "Book another visit")}
                </Button>
                <Button size="sm" variant="ghost" className="justify-start">
                  <MessageCircle className="size-4" />
                  {t("แชทกับพยาบาล", "Chat with a nurse")}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
