/**
 * Mock data for the Spine & Joint Clinic patient concept.
 * Doctors are fictional (no real-person likenesses) — this is an unofficial concept demo.
 */

export type Doctor = {
  id: string;
  nameTh: string;
  nameEn: string;
  titleTh: string;
  titleEn: string;
  focusTh: string;
  focusEn: string;
  years: number;
  surgeries: string;
  initials: string;
  tint: string; // tailwind gradient classes for the avatar
};

export type PainArea = {
  id: string;
  labelTh: string;
  labelEn: string;
  descTh: string;
  descEn: string;
};

export type Service = {
  id: string;
  nameTh: string;
  nameEn: string;
  descTh: string;
  descEn: string;
  metaTh: string;
  metaEn: string;
};

export type PainLog = {
  dayTh: string;
  dayEn: string;
  score: number; // 0–10
  noteTh: string;
  noteEn: string;
};

export type RecoveryTask = {
  id: string;
  titleTh: string;
  titleEn: string;
  metaTh: string;
  metaEn: string;
  done: boolean;
  kind: "exercise" | "medication" | "checkup";
};

export type Testimonial = {
  quoteTh: string;
  quoteEn: string;
  nameTh: string;
  nameEn: string;
  metaTh: string;
  metaEn: string;
  rating: number;
};

export type Stat = { value: string; labelTh: string; labelEn: string };
export type Faq = { qTh: string; qEn: string; aTh: string; aEn: string };

export const doctors: Doctor[] = [
  {
    id: "thanin",
    nameTh: "นพ. ธนินทร์ วรกุล",
    nameEn: "Dr. Thanin Worakul",
    titleTh: "ศัลยแพทย์กระดูกสันหลัง (ผ่าตัดส่องกล้อง)",
    titleEn: "Spine Surgeon — Endoscopic (MIS)",
    focusTh: "หมอนรองกระดูกทับเส้นประสาท · โพรงกระดูกสันหลังตีบ",
    focusEn: "Herniated disc · Spinal stenosis",
    years: 14,
    surgeries: "5,000+",
    initials: "TW",
    tint: "from-brand-500 to-brand-700",
  },
  {
    id: "nattaya",
    nameTh: "พญ. ณัฐญา ศรีพิพัฒน์",
    nameEn: "Dr. Nattaya Sripipat",
    titleTh: "แพทย์เวชศาสตร์ฟื้นฟู",
    titleEn: "Rehabilitation Physician",
    focusTh: "ออฟฟิศซินโดรม · ฟื้นฟูหลังผ่าตัด",
    focusEn: "Office syndrome · Post-op recovery",
    years: 11,
    surgeries: "8,000+",
    initials: "NS",
    tint: "from-sand-400 to-sand-500",
  },
  {
    id: "krit",
    nameTh: "นพ. กฤต อนันตชัย",
    nameEn: "Dr. Krit Anantachai",
    titleTh: "ศัลยแพทย์กระดูกและข้อ",
    titleEn: "Orthopedic Surgeon",
    focusTh: "ปวดร้าวลงขา · ข้อสะโพกและเข่า",
    focusEn: "Sciatica · Hip & knee",
    years: 17,
    surgeries: "6,500+",
    initials: "KA",
    tint: "from-ink-600 to-ink-800",
  },
];

export const painAreas: PainArea[] = [
  { id: "neck", labelTh: "คอ / บ่า", labelEn: "Neck & shoulder", descTh: "ปวดคอ ร้าวลงแขน", descEn: "Neck pain, radiating to arm" },
  { id: "upper-back", labelTh: "หลังส่วนบน", labelEn: "Upper back", descTh: "ปวดสะบัก หลังช่วงบน", descEn: "Upper-back & shoulder-blade pain" },
  { id: "lower-back", labelTh: "หลังส่วนล่าง", labelEn: "Lower back", descTh: "ปวดเอว เรื้อรัง", descEn: "Chronic lower-back pain" },
  { id: "sciatica", labelTh: "ปวดร้าวลงขา", labelEn: "Sciatica", descTh: "ชา ร้าวจากเอวลงขา", descEn: "Numbness radiating down the leg" },
  { id: "hip", labelTh: "สะโพก", labelEn: "Hip", descTh: "ปวดสะโพก ขัดเวลาเดิน", descEn: "Hip pain when walking" },
  { id: "knee", labelTh: "เข่า", labelEn: "Knee", descTh: "ปวดเข่า ลงน้ำหนักไม่ได้", descEn: "Knee pain on weight-bearing" },
  { id: "office", labelTh: "ออฟฟิศซินโดรม", labelEn: "Office syndrome", descTh: "ปวดเมื่อยจากการนั่งนาน", descEn: "Strain from long sitting" },
  { id: "not-sure", labelTh: "ยังไม่แน่ใจ", labelEn: "Not sure yet", descTh: "ให้แพทย์ช่วยประเมิน", descEn: "Let the doctor assess" },
];

export const services: Service[] = [
  {
    id: "endoscopic",
    nameTh: "ผ่าตัดส่องกล้องกระดูกสันหลัง",
    nameEn: "Endoscopic spine surgery",
    descTh: "แผลเล็กกว่า 1 ซม. ฟื้นตัวไว กลับบ้านได้เร็ว",
    descEn: "Sub-1cm incision, fast recovery, same-day discharge",
    metaTh: "แผลเล็ก · พักฟื้นไว",
    metaEn: "Minimally invasive",
  },
  {
    id: "consult",
    nameTh: "ปรึกษาแพทย์เฉพาะทาง",
    nameEn: "Specialist consultation",
    descTh: "ประเมินอาการ อ่านผล MRI/X-ray วางแผนการรักษา",
    descEn: "Assessment, MRI/X-ray review, treatment plan",
    metaTh: "พบแพทย์ 30–45 นาที",
    metaEn: "30–45 min with a doctor",
  },
  {
    id: "physio",
    nameTh: "กายภาพบำบัด & ฟื้นฟู",
    nameEn: "Physiotherapy & rehab",
    descTh: "โปรแกรมฟื้นฟูเฉพาะบุคคล ลดการกลับมาเป็นซ้ำ",
    descEn: "Personalized rehab to prevent recurrence",
    metaTh: "ออกแบบเฉพาะคุณ",
    metaEn: "Tailored program",
  },
  {
    id: "second-opinion",
    nameTh: "ขอความเห็นที่สอง",
    nameEn: "Second opinion",
    descTh: "ไม่อยากผ่าตัด? ขออีกความเห็นก่อนตัดสินใจ",
    descEn: "Unsure about surgery? Get another view first",
    metaTh: "อุ่นใจก่อนตัดสินใจ",
    metaEn: "Confidence before deciding",
  },
];

export const stats: Stat[] = [
  { value: "20,000+", labelTh: "ผู้ป่วยที่ดูแล", labelEn: "Patients cared for" },
  { value: "5,000+", labelTh: "เคสผ่าตัดส่องกล้อง", labelEn: "Endoscopic cases" },
  { value: "< 1 ซม.", labelTh: "ขนาดแผลผ่าตัด", labelEn: "Incision size" },
  { value: "4.9/5", labelTh: "ความพึงพอใจ", labelEn: "Patient rating" },
];

export const testimonials: Testimonial[] = [
  {
    quoteTh: "ปวดหลังร้าวลงขามาเป็นปี จองคิวผ่านแอปตอนตีสอง พบแพทย์ในสองวัน ผ่าตัดส่องกล้องแล้วกลับบ้านวันเดียวกัน",
    quoteEn: "A year of sciatica. Booked at 2am from the app, saw a doctor in two days, endoscopic surgery and home the same day.",
    nameTh: "คุณสมชาย", nameEn: "Somchai", metaTh: "อายุ 52 · หมอนรองกระดูกทับเส้น", metaEn: "Age 52 · Herniated disc", rating: 5,
  },
  {
    quoteTh: "ชอบที่เห็นตารางนัดและโปรแกรมฟื้นฟูในที่เดียว ไม่ต้องโทรถามพยาบาลบ่อย ๆ",
    quoteEn: "I love seeing my appointments and rehab plan in one place — no more calling the nurse every day.",
    nameTh: "คุณพิมพ์", nameEn: "Pim", metaTh: "อายุ 34 · ออฟฟิศซินโดรม", metaEn: "Age 34 · Office syndrome", rating: 5,
  },
  {
    quoteTh: "ขอความเห็นที่สองก่อนตัดสินใจ คุยกับแพทย์ตรงไปตรงมา ไม่กดดันให้ผ่าตัด",
    quoteEn: "Got a second opinion first. Honest conversation, no pressure to operate.",
    nameTh: "คุณวีระ", nameEn: "Weera", metaTh: "อายุ 47 · โพรงกระดูกตีบ", metaEn: "Age 47 · Spinal stenosis", rating: 5,
  },
];

export const faqs: Faq[] = [
  {
    qTh: "ผ่าตัดส่องกล้องต่างจากผ่าตัดเปิดแผลอย่างไร?",
    qEn: "How is endoscopic surgery different from open surgery?",
    aTh: "แผลเล็กกว่า 1 ซม. เจ็บน้อยกว่า เสียเลือดน้อย และผู้ป่วยส่วนใหญ่กลับบ้านได้ภายในวันเดียว",
    aEn: "A sub-1cm incision means less pain, minimal blood loss, and most patients go home the same day.",
  },
  {
    qTh: "ต้องมีผล MRI ก่อนไหม?",
    qEn: "Do I need an MRI first?",
    aTh: "ไม่จำเป็นต้องมีก่อน หากมีผลเดิมอัปโหลดเข้าระบบได้เลย ถ้ายังไม่มีแพทย์จะช่วยประเมินและแนะนำ",
    aEn: "Not required up front. Upload existing scans if you have them; if not, the doctor will assess and advise.",
  },
  {
    qTh: "จองแล้วเปลี่ยนหรือยกเลิกได้ไหม?",
    qEn: "Can I reschedule or cancel?",
    aTh: "ได้ จัดการนัดหมายทั้งหมดได้เองในหน้าแดชบอร์ดผู้ป่วย หรือทักแชทกับทีมพยาบาล",
    aEn: "Yes — manage every appointment yourself from the patient dashboard, or chat with the nurse team.",
  },
  {
    qTh: "มีบริการภาษาอังกฤษไหม?",
    qEn: "Is English service available?",
    aTh: "มี ทั้งแพทย์และทีมงานสื่อสารภาษาอังกฤษได้ และสลับภาษาในแอปได้ทุกหน้า",
    aEn: "Yes — doctors and staff speak English, and you can switch the app language on any screen.",
  },
];

/* ---- Patient dashboard mock state ---- */

export const painLogs: PainLog[] = [
  { dayTh: "14 วันก่อน", dayEn: "14 days ago", score: 8, noteTh: "ก่อนผ่าตัด ปวดร้าวลงขา", noteEn: "Pre-op, radiating leg pain" },
  { dayTh: "10 วันก่อน", dayEn: "10 days ago", score: 6, noteTh: "หลังผ่าตัด 1 วัน", noteEn: "Day 1 post-op" },
  { dayTh: "7 วันก่อน", dayEn: "7 days ago", score: 4, noteTh: "เริ่มเดินได้เอง", noteEn: "Walking unaided" },
  { dayTh: "3 วันก่อน", dayEn: "3 days ago", score: 3, noteTh: "ทำกายภาพต่อเนื่อง", noteEn: "Keeping up with physio" },
  { dayTh: "เมื่อวาน", dayEn: "Yesterday", score: 2, noteTh: "นอนหลับได้เต็มคืน", noteEn: "Slept through the night" },
  { dayTh: "วันนี้", dayEn: "Today", score: 2, noteTh: "ดีขึ้นมาก", noteEn: "Much better" },
];

export const recoveryTasks: RecoveryTask[] = [
  { id: "walk", titleTh: "เดินเบา ๆ 15 นาที", titleEn: "Gentle walk, 15 min", metaTh: "วันนี้ · เช้า-เย็น", metaEn: "Today · AM & PM", done: true, kind: "exercise" },
  { id: "stretch", titleTh: "ยืดกล้ามเนื้อหลัง 3 ท่า", titleEn: "Back stretches, 3 moves", metaTh: "วันนี้", metaEn: "Today", done: true, kind: "exercise" },
  { id: "med", titleTh: "ยาแก้อักเสบหลังอาหาร", titleEn: "Anti-inflammatory after meals", metaTh: "วันนี้ · 12:00", metaEn: "Today · 12:00", done: false, kind: "medication" },
  { id: "core", titleTh: "บริหารแกนกลางลำตัว", titleEn: "Core activation set", metaTh: "วันนี้ · เย็น", metaEn: "Today · evening", done: false, kind: "exercise" },
  { id: "checkup", titleTh: "นัดติดตามอาการ", titleEn: "Follow-up appointment", metaTh: "ในอีก 5 วัน", metaEn: "In 5 days", done: false, kind: "checkup" },
];

export const timeSlots = ["09:00", "10:30", "11:30", "13:30", "15:00", "16:30"];

/** Build a list of upcoming days, computed on the client so it always shows the near future. */
export function buildUpcomingDays(count = 6): { date: Date; full: boolean }[] {
  const out: { date: Date; full: boolean }[] = [];
  const start = new Date();
  let added = 0;
  let offset = 0;
  while (added < count) {
    const d = new Date(start);
    d.setDate(start.getDate() + offset);
    offset += 1;
    if (d.getDay() === 0) continue; // clinic closed Sundays
    out.push({ date: d, full: offset % 4 === 0 }); // mark a couple as fully booked
    added += 1;
  }
  return out;
}
