"use client";

import { Clock3 } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { getClinicStatus, type ClinicStatus } from "@/lib/hours";
import { formatClockTime, formatTimeRange } from "@/lib/format";
import type { Dictionary } from "@/messages/en";
import type { Locale } from "@/lib/i18n";
import { interpolate } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

type LiveHoursProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function LiveHours({ locale, dictionary }: LiveHoursProps) {
  const [status, setStatus] = useState<ClinicStatus | null>(null);
  const { contact } = dictionary;

  useEffect(() => {
    const update = () => setStatus(getClinicStatus());
    update();
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  const statusText = status
    ? status.isOpen && status.closesAt
      ? `${contact.openNow} · ${interpolate(contact.closesAt, {
          time: formatClockTime(status.closesAt, locale),
        })}`
      : status.nextOpenDay && status.nextOpenTime
        ? `${contact.closedNow} · ${interpolate(contact.opensAt, {
            day:
              status.daysUntilNextOpen === 0
                ? contact.today
                : status.daysUntilNextOpen === 1
                  ? contact.tomorrow
                  : status.nextOpenDay.day[locale],
            time: formatClockTime(status.nextOpenTime, locale),
          })}`
        : contact.closedNow
    : contact.checking;

  return (
    <div className="rounded-[1.55rem] border border-ink/[0.07] bg-white p-5 shadow-[0_22px_50px_-42px_rgba(9,45,46,0.28)] sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-crystal-50 text-crystal-700 ring-1 ring-crystal-900/[0.04]">
            <Clock3 className="size-4.5" strokeWidth={1.6} />
          </span>
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink/50 rtl:tracking-normal">
              {contact.hoursLabel}
            </p>
            <p className="mt-1 text-[0.78rem] font-semibold text-ink">
              {status
                ? interpolate(contact.riyadhTime, {
                    time: formatClockTime(status.clockTime, locale),
                  })
                : "—"}
            </p>
          </div>
        </div>
        <span
          aria-live="polite"
          className={cn(
            "inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-[0.6rem] font-semibold",
            status?.isOpen
              ? "border-crystal-200 bg-crystal-50 text-crystal-800"
              : "border-ink/[0.06] bg-crystal-25 text-ink/58",
          )}
        >
          <span className="relative flex size-1.5">
            {status?.isOpen ? (
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-crystal-500 opacity-50" />
            ) : null}
            <span
              className={cn(
                "relative inline-flex size-1.5 rounded-full",
                status?.isOpen ? "bg-crystal-500" : "bg-ink/25",
              )}
            />
          </span>
          {status
            ? status.isOpen
              ? contact.openNow
              : contact.closedNow
            : contact.checking}
        </span>
      </div>

      <p className="mt-4 rounded-xl bg-crystal-25 px-3.5 py-2.5 text-[0.68rem] font-medium text-ink/65">
        {statusText}
      </p>

      <ul className="mt-4 divide-y divide-ink/[0.05]">
        {site.hours.map((day) => {
          const isToday = status?.today.dayIndex === day.dayIndex;
          return (
            <li
              key={day.day.en}
              className={cn(
                "flex items-center justify-between gap-4 py-2.5 text-[0.71rem]",
                isToday ? "font-semibold text-ink" : "text-ink/65",
              )}
            >
              <span className="flex items-center gap-2">
                {isToday ? (
                  <span className="size-1 rounded-full bg-gold-500" />
                ) : (
                  <span className="size-1 rounded-full bg-transparent" />
                )}
                {day.day[locale]}
              </span>
              <span
                dir="ltr"
                className={cn(
                  "font-medium",
                  !day.open ? "text-ink/45" : isToday ? "text-crystal-800" : "",
                )}
              >
                {day.open
                  ? formatTimeRange(day.open, day.close, locale)
                  : contact.closed}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
