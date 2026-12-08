import { site, type OpeningHour } from "@/data/site";
import { getRiyadhParts } from "@/lib/format";

export type ClinicStatus = {
  isOpen: boolean;
  today: OpeningHour;
  clockTime: string;
  closesAt: string | null;
  nextOpenDay: OpeningHour | null;
  nextOpenTime: string | null;
  daysUntilNextOpen: number | null;
};

function toMinutes(time: string): number {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

function scheduleForDay(dayIndex: number): OpeningHour {
  return (
    site.hours.find((entry) => entry.dayIndex === dayIndex) ?? site.hours[6]
  );
}

export function getClinicStatus(now = new Date()): ClinicStatus {
  const riyadh = getRiyadhParts(now);
  const today = scheduleForDay(riyadh.weekdayIndex);
  const clockTime = `${String(Math.floor(riyadh.minutes / 60)).padStart(2, "0")}:${String(
    riyadh.minutes % 60,
  ).padStart(2, "0")}`;

  const isOpen = Boolean(
    today.open &&
      today.close &&
      riyadh.minutes >= toMinutes(today.open) &&
      riyadh.minutes < toMinutes(today.close),
  );

  if (isOpen) {
    return {
      isOpen,
      today,
      clockTime,
      closesAt: today.close,
      nextOpenDay: null,
      nextOpenTime: null,
      daysUntilNextOpen: null,
    };
  }

  if (
    today.open &&
    riyadh.minutes < toMinutes(today.open)
  ) {
    return {
      isOpen,
      today,
      clockTime,
      closesAt: null,
      nextOpenDay: today,
      nextOpenTime: today.open,
      daysUntilNextOpen: 0,
    };
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDayIndex = (riyadh.weekdayIndex + offset) % 7;
    const schedule = scheduleForDay(nextDayIndex);
    if (schedule.open) {
      return {
        isOpen,
        today,
        clockTime,
        closesAt: null,
        nextOpenDay: schedule,
        nextOpenTime: schedule.open,
        daysUntilNextOpen: offset,
      };
    }
  }

  return {
    isOpen,
    today,
    clockTime,
    closesAt: null,
    nextOpenDay: null,
    nextOpenTime: null,
    daysUntilNextOpen: null,
  };
}
