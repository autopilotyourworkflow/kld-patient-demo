"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Stethoscope,
  CalendarDays,
  User,
  PencilLine,
  LayoutDashboard,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { StepIndicator } from "./StepIndicator";
import { painAreas, doctors, timeSlots, buildUpcomingDays } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { formatDate, cn } from "@/lib/utils";

type Details = { name: string; phone: string; note: string };

export function BookingWizard() {
  const { t, lang } = useLang();

  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [area, setArea] = useState<string | null>(null);
  const [doctor, setDoctor] = useState<string | null>(null);
  const [dateIdx, setDateIdx] = useState<number | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [details, setDetails] = useState<Details>({ name: "", phone: "", note: "" });
  const [confirmed, setConfirmed] = useState(false);
  const [days, setDays] = useState<{ date: Date; full: boolean }[]>([]);

  // Build near-future days on the client (keeps slots live, avoids hydration mismatch).
  useEffect(() => {
    setDays(buildUpcomingDays(6));
  }, []);

  // Prefill from query (?area=, ?doctor=) — set after mount.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const a = p.get("area");
    const d = p.get("doctor");
    if (a && painAreas.some((x) => x.id === a)) setArea(a);
    if (d && doctors.some((x) => x.id === d)) setDoctor(d);
  }, []);

  const steps = [
    t("อาการ", "Symptom"),
    t("แพทย์", "Doctor"),
    t("วันเวลา", "Date & time"),
    t("ข้อมูล", "Details"),
    t("ยืนยัน", "Confirm"),
  ];

  const phoneOk = details.phone.replace(/\D/g, "").length >= 9;
  const nameOk = details.name.trim().length >= 2;

  const canNext = useMemo(() => {
    switch (step) {
      case 0:
        return !!area;
      case 1:
        return !!doctor;
      case 2:
        return dateIdx !== null && !!time;
      case 3:
        return nameOk && phoneOk;
      default:
        return true;
    }
  }, [step, area, doctor, dateIdx, time, nameOk, phoneOk]);

  const go = (next: number) => {
    setDir(next > step ? 1 : -1);
    setStep(next);
  };

  const selectedArea = painAreas.find((a) => a.id === area);
  const selectedDoctor = doctors.find((d) => d.id === doctor);
  const selectedDay = dateIdx !== null ? days[dateIdx] : undefined;

  if (confirmed) {
    return <ConfirmedScreen detailsName={details.name} />;
  }

  return (
    <div className="flex flex-col gap-8">
      <StepIndicator steps={steps} current={step} />

      <div className="relative min-h-[320px] overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -36 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* STEP 0 — symptom */}
            {step === 0 && (
              <StepShell
                title={t("วันนี้รู้สึกปวดตรงไหน?", "Where does it hurt today?")}
                subtitle={t("เลือกบริเวณที่ปวดมากที่สุด", "Pick the area that bothers you most.")}
              >
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {painAreas.map((a) => (
                    <OptionTile
                      key={a.id}
                      selected={area === a.id}
                      onClick={() => setArea(a.id)}
                      title={t(a.labelTh, a.labelEn)}
                      desc={t(a.descTh, a.descEn)}
                    />
                  ))}
                </div>
              </StepShell>
            )}

            {/* STEP 1 — doctor */}
            {step === 1 && (
              <StepShell
                title={t("เลือกแพทย์", "Choose a doctor")}
                subtitle={t("หรือให้เราจับคู่แพทย์ที่เหมาะกับอาการของคุณ", "Or let us match the right specialist for you.")}
              >
                <div className="flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => setDoctor("any")}
                    className={tileCls(doctor === "any")}
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                      <Stethoscope className="size-6" />
                    </span>
                    <span className="flex flex-col text-left">
                      <span className="font-bold text-ink-900">
                        {t("จับคู่แพทย์ให้ฉัน", "Match me with a specialist")}
                      </span>
                      <span className="text-sm text-ink-500">
                        {t("แนะนำสำหรับผู้ที่ยังไม่แน่ใจ", "Recommended if you're unsure")}
                      </span>
                    </span>
                    {doctor === "any" && <Check className="ml-auto size-5 text-brand-600" />}
                  </button>
                  {doctors.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDoctor(d.id)}
                      className={tileCls(doctor === d.id)}
                    >
                      <Avatar initials={d.initials} tint={d.tint} size="sm" />
                      <span className="flex flex-col text-left">
                        <span className="font-bold text-ink-900">{t(d.nameTh, d.nameEn)}</span>
                        <span className="text-sm text-brand-600">{t(d.titleTh, d.titleEn)}</span>
                      </span>
                      {doctor === d.id && <Check className="ml-auto size-5 text-brand-600" />}
                    </button>
                  ))}
                </div>
              </StepShell>
            )}

            {/* STEP 2 — date & time */}
            {step === 2 && (
              <StepShell
                title={t("เลือกวันและเวลา", "Pick a date & time")}
                subtitle={t("เปิดทำการ จันทร์ถึงเสาร์", "Open Monday to Saturday.")}
              >
                <div className="flex flex-col gap-6">
                  <div>
                    <p className="mb-2 text-sm font-semibold text-ink-700">{t("วันที่", "Date")}</p>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                      {days.length === 0
                        ? Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="h-16 animate-pulse rounded-2xl bg-ink-100" />
                          ))
                        : days.map((d, i) => (
                            <button
                              key={i}
                              type="button"
                              disabled={d.full}
                              onClick={() => setDateIdx(i)}
                              className={cn(
                                "flex flex-col items-center rounded-2xl border px-2 py-3 text-center transition-all",
                                d.full && "cursor-not-allowed opacity-40",
                                dateIdx === i
                                  ? "border-brand-600 bg-brand-50 ring-2 ring-brand-100"
                                  : "border-ink-100 hover:border-brand-200",
                              )}
                            >
                              <span className="text-xs font-semibold text-ink-400">
                                {formatDate(d.date, lang).split(" ")[0]}
                              </span>
                              <span className="text-lg font-extrabold text-ink-900">
                                {d.date.getDate()}
                              </span>
                              {d.full && (
                                <span className="text-[0.6rem] text-ink-400">
                                  {t("เต็ม", "Full")}
                                </span>
                              )}
                            </button>
                          ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 text-sm font-semibold text-ink-700">{t("เวลา", "Time")}</p>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          disabled={dateIdx === null}
                          onClick={() => setTime(slot)}
                          className={cn(
                            "rounded-xl border py-2.5 text-sm font-semibold transition-all disabled:opacity-40",
                            time === slot
                              ? "border-brand-600 bg-brand-600 text-white"
                              : "border-ink-100 text-ink-700 hover:border-brand-200",
                          )}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </StepShell>
            )}

            {/* STEP 3 — details */}
            {step === 3 && (
              <StepShell
                title={t("ข้อมูลติดต่อ", "Your details")}
                subtitle={t("เราจะส่งการยืนยันและการแจ้งเตือนนัดให้คุณ", "We'll send your confirmation and reminders here.")}
              >
                <div className="flex flex-col gap-4">
                  <Field label={t("ชื่อ-นามสกุล", "Full name")}>
                    <input
                      value={details.name}
                      onChange={(e) => setDetails({ ...details, name: e.target.value })}
                      placeholder={t("เช่น สมชาย ใจดี", "e.g. Somchai Jaidee")}
                      className={inputCls}
                    />
                  </Field>
                  <Field
                    label={t("เบอร์โทรศัพท์", "Phone number")}
                    hint={details.phone && !phoneOk ? t("กรอกเบอร์ให้ครบ", "Enter a valid number") : undefined}
                  >
                    <input
                      value={details.phone}
                      onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                      inputMode="tel"
                      placeholder="08X-XXX-XXXX"
                      className={inputCls}
                    />
                  </Field>
                  <Field label={t("อาการเพิ่มเติม (ไม่บังคับ)", "Anything else? (optional)")}>
                    <textarea
                      value={details.note}
                      onChange={(e) => setDetails({ ...details, note: e.target.value })}
                      rows={3}
                      placeholder={t("เล่าอาการคร่าว ๆ ให้แพทย์ทราบ", "Briefly describe your symptoms for the doctor")}
                      className={cn(inputCls, "resize-none")}
                    />
                  </Field>
                </div>
              </StepShell>
            )}

            {/* STEP 4 — confirm */}
            {step === 4 && (
              <StepShell
                title={t("ตรวจสอบและยืนยัน", "Review & confirm")}
                subtitle={t("ตรวจสอบรายละเอียดก่อนยืนยันการจอง", "Check the details before you confirm.")}
              >
                <div className="flex flex-col divide-y divide-ink-100 rounded-3xl border border-ink-100 bg-white">
                  <SummaryRow
                    icon={Stethoscope}
                    label={t("อาการ", "Symptom")}
                    value={selectedArea ? t(selectedArea.labelTh, selectedArea.labelEn) : "-"}
                    onEdit={() => go(0)}
                  />
                  <SummaryRow
                    icon={User}
                    label={t("แพทย์", "Doctor")}
                    value={
                      doctor === "any"
                        ? t("จับคู่แพทย์ให้ฉัน", "Matched specialist")
                        : selectedDoctor
                          ? t(selectedDoctor.nameTh, selectedDoctor.nameEn)
                          : "-"
                    }
                    onEdit={() => go(1)}
                  />
                  <SummaryRow
                    icon={CalendarDays}
                    label={t("วันเวลา", "Date & time")}
                    value={
                      selectedDay
                        ? `${formatDate(selectedDay.date, lang)} · ${time ?? ""}`
                        : "-"
                    }
                    onEdit={() => go(2)}
                  />
                  <SummaryRow
                    icon={User}
                    label={t("ผู้ป่วย", "Patient")}
                    value={details.name ? `${details.name} · ${details.phone}` : "-"}
                    onEdit={() => go(3)}
                  />
                </div>
              </StepShell>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* nav */}
      <div className="flex items-center justify-between gap-3 border-t border-ink-100 pt-5">
        <Button
          variant="ghost"
          size="md"
          onClick={() => go(Math.max(0, step - 1))}
          className={cn(step === 0 && "pointer-events-none opacity-0")}
        >
          <ArrowLeft className="size-4" />
          {t("ย้อนกลับ", "Back")}
        </Button>

        {step < 4 ? (
          <Button size="md" onClick={() => canNext && go(step + 1)} className={cn(!canNext && "opacity-50")}>
            {t("ถัดไป", "Continue")}
            <ArrowRight className="size-4" />
          </Button>
        ) : (
          <Button size="md" onClick={() => setConfirmed(true)}>
            <CheckCircle2 className="size-5" />
            {t("ยืนยันการจอง", "Confirm booking")}
          </Button>
        )}
      </div>
    </div>
  );
}

/* ---------- small building blocks ---------- */

const inputCls =
  "w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-ink-900 placeholder:text-ink-400 transition-colors focus:border-brand-500 focus:outline-none";

function tileCls(selected: boolean) {
  return cn(
    "flex w-full items-center gap-4 rounded-2xl border p-4 transition-all duration-200",
    selected
      ? "border-brand-600 bg-brand-50/60 ring-2 ring-brand-100"
      : "border-ink-100 bg-white hover:border-brand-200 hover:-translate-y-0.5",
  );
}

function StepShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold tracking-tight text-ink-900 sm:text-2xl">{title}</h2>
        {subtitle && <p className="text-ink-500">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

function OptionTile({
  selected,
  onClick,
  title,
  desc,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  desc: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col items-start gap-1 rounded-2xl border p-4 text-left transition-all duration-200",
        selected
          ? "border-brand-600 bg-brand-50/60 ring-2 ring-brand-100"
          : "border-ink-100 bg-white hover:border-brand-200 hover:-translate-y-0.5",
      )}
    >
      <span className="font-bold text-ink-900">{title}</span>
      <span className="text-xs leading-snug text-ink-500">{desc}</span>
    </button>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-semibold text-ink-700">{label}</span>
      {children}
      {hint && <span className="text-xs font-medium text-rose-500">{hint}</span>}
    </label>
  );
}

function SummaryRow({
  icon: Icon,
  label,
  value,
  onEdit,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  onEdit: () => void;
}) {
  return (
    <div className="flex items-center gap-4 p-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
        <Icon className="size-5" />
      </span>
      <div className="flex flex-col">
        <span className="text-xs font-semibold uppercase tracking-wide text-ink-400">{label}</span>
        <span className="font-semibold text-ink-900">{value}</span>
      </div>
      <button
        type="button"
        onClick={onEdit}
        className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline"
      >
        <PencilLine className="size-3.5" />
        {value && "แก้ไข / Edit"}
      </button>
    </div>
  );
}

function ConfirmedScreen({ detailsName }: { detailsName: string }) {
  const { t } = useLang();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center gap-6 py-8 text-center"
    >
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 200, damping: 14 }}
        className="grid size-20 place-items-center rounded-full bg-brand-600 text-white shadow-lift"
      >
        <Check className="size-10" strokeWidth={3} />
      </motion.span>
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">
          {t("ยืนยันการจองแล้ว!", "You're booked!")}
        </h2>
        <p className="max-w-md text-pretty text-ink-500">
          {t(
            `ขอบคุณ${detailsName ? ` คุณ${detailsName}` : ""} เราได้ส่งรายละเอียดนัดหมายและการเตรียมตัวให้ทาง SMS แล้ว`,
            `Thanks${detailsName ? `, ${detailsName}` : ""} — we've texted your appointment details and how to prepare.`,
          )}
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button href="/dashboard" size="lg">
          <LayoutDashboard className="size-5" />
          {t("ไปที่แดชบอร์ดผู้ป่วย", "Go to patient dashboard")}
        </Button>
        <Button href="/" variant="secondary" size="lg">
          {t("กลับหน้าแรก", "Back to home")}
        </Button>
      </div>
    </motion.div>
  );
}
