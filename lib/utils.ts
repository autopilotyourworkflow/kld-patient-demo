export type ClassValue = string | number | null | false | undefined;

/** Tiny className joiner (no extra deps — classes are authored to not conflict). */
export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(" ");
}

/** Format a Date to a short Thai/EN label. */
export function formatDate(d: Date, lang: "th" | "en"): string {
  return d.toLocaleDateString(lang === "th" ? "th-TH" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}
