import { site } from "@/data/site";
import { getRiyadhParts, intlLocale } from "@/lib/format";
import type { Locale } from "@/lib/i18n";

export type AvailableDate = {
  iso: string;
  weekdayShort: string;
  weekdayLong: string;
  dayNumber: string;
  monthShort: string;
  monthLong: string;
};

export type TimeSlot = {
  time: string;
  period: "morning" | "afternoon" | "evening";
};

const DAY_MS = 86_400_000;

function timeToMinutes(time: string): number {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

function scheduleForDate(date: Date) {
  return site.hours.find((entry) => entry.dayIndex === date.getUTCDay());
}

function formatDatePiece(
  date: Date,
  locale: Locale,
  options: Intl.DateTimeFormatOptions,
): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    ...options,
    timeZone: "UTC",
  }).format(date);
}

export function getAvailableDates(
  locale: Locale,
  count = 10,
  now = new Date(),
): AvailableDate[] {
  const riyadh = getRiyadhParts(now);
  const base = Date.UTC(riyadh.year, riyadh.month - 1, riyadh.day, 12);
  const dates: AvailableDate[] = [];

  for (let offset = 0; offset < 30 && dates.length < count; offset += 1) {
    const date = new Date(base + offset * DAY_MS);
    const schedule = scheduleForDate(date);

    if (!schedule?.open || !schedule.close) {
      continue;
    }

    // A booking needs a practical lead time; skip today if the clinic is too
    // close to closing for a comfortable consultation.
    if (
      offset === 0 &&
      riyadh.minutes >= timeToMinutes(schedule.close) - 60
    ) {
      continue;
    }

    dates.push({
      iso: date.toISOString().slice(0, 10),
      weekdayShort: formatDatePiece(date, locale, { weekday: "short" }),
      weekdayLong: formatDatePiece(date, locale, { weekday: "long" }),
      dayNumber: formatDatePiece(date, locale, { day: "numeric" }),
      monthShort: formatDatePiece(date, locale, { month: "short" }),
      monthLong: formatDatePiece(date, locale, { month: "long" }),
    });
  }

  return dates;
}

export function getTimeSlots(dateIso: string, now = new Date()): TimeSlot[] {
  if (!dateIso) {
    return [];
  }

  const date = new Date(`${dateIso}T12:00:00Z`);
  const schedule = scheduleForDate(date);

  if (!schedule?.open || !schedule.close) {
    return [];
  }

  const closingLimit = timeToMinutes(schedule.close) - 60;
  const riyadh = getRiyadhParts(now);
  const todayIso = new Date(
    Date.UTC(riyadh.year, riyadh.month - 1, riyadh.day, 12),
  )
    .toISOString()
    .slice(0, 10);
  const minimumStart = dateIso === todayIso ? riyadh.minutes + 60 : 0;

  const slots: TimeSlot[] = [];
  for (
    let minutes = timeToMinutes(schedule.open);
    minutes <= closingLimit;
    minutes += 30
  ) {
    if (minutes < minimumStart) {
      continue;
    }

    const hour = Math.floor(minutes / 60);
    const minute = String(minutes % 60).padStart(2, "0");
    const time = `${String(hour).padStart(2, "0")}:${minute}`;

    slots.push({
      time,
      period: hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening",
    });
  }

  return slots;
}

export function formatLongBookingDate(
  iso: string,
  locale: Locale,
): string {
  if (!iso) {
    return "";
  }
  const date = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat(intlLocale(locale), {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function cleanPhoneNumber(phone: string): string {
  return phone.replace(/[\s()-]/g, "");
}
