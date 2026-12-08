import type { Locale } from "@/lib/i18n";

const localeTags: Record<Locale, string> = {
  en: "en-US",
  ar: "ar-SA-u-ca-gregory-nu-latn",
};

export function intlLocale(locale: Locale): string {
  return localeTags[locale];
}

export function formatClockTime(time: string, locale: Locale): string {
  const [hour, minute] = time.split(":").map(Number);
  const date = new Date(Date.UTC(2026, 0, 1, hour, minute));
  return new Intl.DateTimeFormat(intlLocale(locale), {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  }).format(date);
}

export function formatTimeRange(
  open: string | null,
  close: string | null,
  locale: Locale,
): string {
  if (!open || !close) {
    return locale === "ar" ? "مغلق" : "Closed";
  }
  return `${formatClockTime(open, locale)} – ${formatClockTime(close, locale)}`;
}

type RiyadhParts = {
  year: number;
  month: number;
  day: number;
  weekdayIndex: number;
  minutes: number;
  timeLabel: string;
};

const weekdayIndexes: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function getRiyadhParts(date = new Date()): RiyadhParts {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Riyadh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "0";

  const hour = Number(get("hour")) % 24;
  const minute = Number(get("minute"));

  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    weekdayIndex: weekdayIndexes[get("weekday")] ?? 0,
    minutes: hour * 60 + minute,
    timeLabel: new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Riyadh",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(date),
  };
}
