import type { Locale } from "@/i18n";

/**
 * Work periods, oldest first. The dates come from the CV.
 * `end: null` means the job is still running.
 */
export const experiencePeriods: { start: string; end: string | null }[] = [
  { start: "2022-10", end: "2023-08" }, // Capstone Project in Bioinformatics
  { start: "2024-06", end: "2025-06" }, // Goethe University
  { start: "2025-06", end: "2025-10" }, // The Code Registry
  { start: "2025-08", end: "2025-09" }, // Freelance project
  { start: "2025-10", end: null }, // Ruth Miskin Training
];

const toMonthIndex = (value: string, fallback: number): number => {
  const [year, month] = value.split("-").map(Number);
  if (!Number.isFinite(year) || !Number.isFinite(month)) return fallback;
  return year * 12 + (month - 1);
};

/** Months of work from the first period to now. A shared month counts once. */
export function experienceMonths(now: Date = new Date()): number {
  const current = now.getFullYear() * 12 + now.getMonth();
  const months = new Set<number>();

  for (const period of experiencePeriods) {
    const start = toMonthIndex(period.start, current);
    const end = period.end ? toMonthIndex(period.end, current) : current;
    for (let index = start; index <= end; index += 1) months.add(index);
  }

  return months.size;
}

/** Ukrainian counts: 1 рік, 2-4 роки, 5+ років. */
const ukPlural = (count: number, one: string, few: string, many: string): string => {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** "3 years 6 months", "3 роки 6 місяців", "3 Jahre und 6 Monate". */
export function experienceLabel(locale: Locale, now: Date = new Date()): string {
  const total = experienceMonths(now);
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];

  if (years > 0) {
    if (locale === "uk") {
      parts.push(`${years} ${ukPlural(years, "рік", "роки", "років")}`);
    } else if (locale === "de") {
      parts.push(`${years} ${years === 1 ? "Jahr" : "Jahre"}`);
    } else {
      parts.push(`${years} ${years === 1 ? "year" : "years"}`);
    }
  }

  if (months > 0) {
    if (locale === "uk") {
      parts.push(`${months} ${ukPlural(months, "місяць", "місяці", "місяців")}`);
    } else if (locale === "de") {
      parts.push(`${months} ${months === 1 ? "Monat" : "Monate"}`);
    } else {
      parts.push(`${months} ${months === 1 ? "month" : "months"}`);
    }
  }

  if (parts.length === 0) {
    if (locale === "uk") return "менше місяця";
    if (locale === "de") return "unter einem Monat";
    return "under a month";
  }

  return parts.join(locale === "de" ? " und " : " ");
}
