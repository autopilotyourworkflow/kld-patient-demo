"use client";

import Link from "next/link";
import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { useLang } from "@/lib/i18n";

export function Footer() {
  const { t } = useLang();

  const cols = [
    {
      title: t("การรักษา", "Care"),
      links: [
        { label: t("ผ่าตัดส่องกล้อง", "Endoscopic surgery"), href: "/#services" },
        { label: t("ปรึกษาแพทย์", "Consultation"), href: "/book" },
        { label: t("กายภาพบำบัด", "Physiotherapy"), href: "/#services" },
        { label: t("ความเห็นที่สอง", "Second opinion"), href: "/book" },
      ],
    },
    {
      title: t("ผู้ป่วย", "Patients"),
      links: [
        { label: t("จองคิว", "Book an appointment"), href: "/book" },
        { label: t("แดชบอร์ดผู้ป่วย", "Patient dashboard"), href: "/dashboard" },
        { label: t("คำถามที่พบบ่อย", "FAQ"), href: "/#faq" },
        { label: t("ทีมแพทย์", "Our doctors"), href: "/#doctors" },
      ],
    },
  ];

  return (
    <footer className="mt-24 border-t border-ink-100 bg-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-ink-500">
              {t(
                "ทางออกสำหรับทุกความเจ็บปวด ดูแลกระดูกสันหลังและข้อด้วยการผ่าตัดส่องกล้องแผลเล็ก",
                "A total solution for pain — spine & joint care with minimally invasive endoscopic surgery.",
              )}
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <h3 className="text-sm font-bold text-ink-900">{col.title}</h3>
              <ul className="flex flex-col gap-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-ink-500 transition-colors hover:text-brand-600">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold text-ink-900">{t("ติดต่อ", "Visit")}</h3>
            <ul className="flex flex-col gap-3 text-sm text-ink-500">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" />
                <span>{t("ทองหล่อ กรุงเทพฯ", "Thonglor, Bangkok")}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-brand-600" />
                <span>062-365-XXXX</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="size-4 shrink-0 text-brand-600" />
                <span>{t("จ.-ส. 09:00-18:00", "Mon-Sat 09:00-18:00")}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Honest concept disclaimer */}
        <div className="mt-12 rounded-2xl border border-dashed border-ink-200 bg-ink-50 p-4 text-center text-xs leading-relaxed text-ink-500">
          {t(
            "ตัวอย่างแนวคิด (concept demo) ที่ออกแบบและพัฒนาโดย Chanon (Beam) Poovaviranon — ไม่ใช่เว็บไซต์ทางการของ KLD และไม่มีความเกี่ยวข้องอย่างเป็นทางการ ข้อมูลแพทย์/ผู้ป่วยทั้งหมดเป็นตัวอย่างสมมติ",
            "An independent concept demo designed & built by Chanon (Beam) Poovaviranon — not an official KLD website and not affiliated. All doctor/patient details are fictional samples.",
          )}{" "}
          <a
            href="https://autopilotyourworkflow.com/work"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-semibold text-brand-600 hover:underline"
          >
            autopilotyourworkflow.com
            <ArrowUpRight className="size-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
