"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { z } from "zod";
import { services } from "@/data/services";
import { site } from "@/data/site";
import type { Dictionary } from "@/messages/en";
import type { Locale } from "@/lib/i18n";
import {
  cleanPhoneNumber,
  formatLongBookingDate,
  getAvailableDates,
  getTimeSlots,
  type AvailableDate,
  type TimeSlot,
} from "@/lib/booking";
import { formatClockTime } from "@/lib/format";
import { interpolate, whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { serviceIcons } from "@/components/ui/service-icons";
import { buttonStyles } from "@/components/ui/Button";
import { WhatsAppGlyph } from "@/components/ui/WhatsAppGlyph";

type BookingValues = {
  service: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  consent: boolean;
};

type BookingFormProps = {
  locale: Locale;
  dictionary: Dictionary;
};

const totalSteps = 4;

export function BookingForm({ locale, dictionary }: BookingFormProps) {
  const { booking, whatsapp, common } = dictionary;
  const [step, setStep] = useState(0);
  const [availableDates, setAvailableDates] = useState<AvailableDate[]>([]);
  const [datesLoaded, setDatesLoaded] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const formRef = useRef<HTMLDivElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const schema = useMemo(
    () =>
      z.object({
        service: z.string().min(1, { message: booking.errors.serviceRequired }),
        date: z.string().min(1, { message: booking.errors.dateRequired }),
        time: z.string().min(1, { message: booking.errors.timeRequired }),
        name: z.string().trim().min(2, { message: booking.errors.nameShort }),
        phone: z
          .string()
          .trim()
          .min(1, { message: booking.errors.phoneInvalid })
          .refine(
            (value) => /^(?:\+?966|0)?5\d{8}$/.test(cleanPhoneNumber(value)),
            { message: booking.errors.phoneInvalid },
          ),
        email: z
          .string()
          .trim()
          .email({ message: booking.errors.emailInvalid })
          .or(z.literal("")),
        notes: z.string().max(500, { message: booking.errors.notesLong }),
        consent: z
          .boolean()
          .refine((value) => value, {
            message: booking.errors.consentRequired,
          }),
      }),
    [booking.errors],
  );

  const resolver = useMemo(
    () => zodResolver(schema) as Resolver<BookingValues>,
    [schema],
  );

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm<BookingValues>({
    resolver,
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      service: "",
      date: "",
      time: "",
      name: "",
      phone: "",
      email: "",
      notes: "",
      consent: false,
    },
  });

  const values = watch();
  const selectedService = services.find(
    (service) => service.slug === values.service,
  );
  const selectedDate = availableDates.find(
    (date) => date.iso === values.date,
  );

  const timeSlots = useMemo(
    () => (values.date ? getTimeSlots(values.date) : []),
    [values.date],
  );

  const groupedSlots = useMemo(() => {
    const groups: { key: TimeSlot["period"]; label: string; slots: TimeSlot[] }[] =
      [
        { key: "morning", label: booking.morning, slots: [] },
        { key: "afternoon", label: booking.afternoon, slots: [] },
        { key: "evening", label: booking.evening, slots: [] },
      ];

    for (const slot of timeSlots) {
      groups.find((group) => group.key === slot.period)?.slots.push(slot);
    }

    return groups.filter((group) => group.slots.length > 0);
  }, [booking.afternoon, booking.evening, booking.morning, timeSlots]);

  useEffect(() => {
    setAvailableDates(getAvailableDates(locale));
    setDatesLoaded(true);
  }, [locale]);

  useEffect(() => {
    if (step > 0) {
      stepHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [step]);

  useEffect(() => {
    if (step === 3) {
      clearErrors(["name", "phone", "email", "notes", "consent"]);
    }
  }, [clearErrors, step]);

  useEffect(() => {
    if (!submitted) {
      return;
    }
    const timeout = window.setTimeout(() => {
      formRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
      successHeadingRef.current?.focus({ preventScroll: true });
    }, 80);
    return () => window.clearTimeout(timeout);
  }, [prefersReducedMotion, submitted]);

  const stepFields: (keyof BookingValues)[][] = [
    ["service"],
    ["date"],
    ["time"],
    ["name", "phone", "email", "notes", "consent"],
  ];

  const goForward = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) {
      setStep((current) => Math.min(totalSteps - 1, current + 1));
    }
  };

  const goBack = () => {
    setStep((current) => Math.max(0, current - 1));
    window.requestAnimationFrame(() => {
      stepHeadingRef.current?.focus({ preventScroll: true });
    });
  };

  const onSubmit = () => {
    setSubmitted(true);
  };

  const selectedDateLabel = values.date
    ? formatLongBookingDate(values.date, locale)
    : booking.summary.notSelected;
  const selectedTimeLabel = values.time
    ? formatClockTime(values.time, locale)
    : booking.summary.notSelected;

  const notesPart = values.notes.trim()
    ? interpolate(whatsapp.notesLine, { notes: values.notes.trim() })
    : "";

  const whatsappMessage = interpolate(whatsapp.bookingMessage, {
    name: values.name || booking.summary.notSelected,
    service: selectedService?.title[locale] ?? booking.summary.notSelected,
    date: selectedDateLabel,
    time: selectedTimeLabel,
    phone: values.phone,
    notes: notesPart,
  });

  const progressPercent = submitted
    ? 100
    : ((step + 1) / totalSteps) * 100;

  const renderStepHeading = (title: string, hint: string) => (
    <>
      <h2
        ref={stepHeadingRef}
        tabIndex={-1}
        className="text-[1.3rem] font-semibold tracking-[-0.035em] text-ink outline-none sm:text-[1.5rem]"
      >
        {title}
      </h2>
      <p className="mt-2 text-[0.77rem] leading-6 text-ink/65">{hint}</p>
    </>
  );

  return (
    <div
      ref={formRef}
      className="relative overflow-hidden rounded-[1.9rem] border border-white/70 bg-white/88 p-5 shadow-[0_36px_90px_-55px_rgba(9,45,46,0.45)] backdrop-blur-xl sm:p-8 lg:p-9"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/80 to-transparent"
        aria-hidden="true"
      />

      {!submitted ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="eyebrow text-crystal-700">
              <Sparkles className="size-3.5 text-gold-500" />
              {booking.eyebrow}
            </span>
            <span className="rounded-full border border-ink/[0.07] bg-crystal-25 px-3 py-1.5 text-[0.59rem] font-semibold text-ink/52">
              {interpolate(booking.stepOf, {
                current: step + 1,
                total: totalSteps,
              })}
            </span>
          </div>

          <ol className="mt-7 grid grid-cols-4 gap-1.5 sm:gap-2">
            {booking.steps.map((label, index) => {
              const isComplete = index < step;
              const isActive = index === step;
              return (
                <li key={label}>
                  <div className="flex items-center">
                    <button
                      type="button"
                      onClick={() => {
                        if (isComplete) {
                          setStep(index);
                        }
                      }}
                      disabled={!isComplete}
                      aria-current={isActive ? "step" : undefined}
                      aria-label={interpolate(booking.backToStep, {
                        step: index + 1,
                      })}
                      className={cn(
                        "grid size-7 shrink-0 place-items-center rounded-full border text-[0.6rem] font-semibold transition-all sm:size-8",
                        isComplete &&
                          "border-crystal-700 bg-crystal-700 text-white hover:bg-crystal-800",
                        isActive &&
                          "border-ink bg-ink text-white shadow-[0_0_0_4px_rgba(10,43,44,0.07)]",
                        !isComplete &&
                          !isActive &&
                          "border-ink/10 bg-white text-ink/42",
                      )}
                    >
                      {isComplete ? (
                        <Check className="size-3.5" strokeWidth={2.3} />
                      ) : (
                        index + 1
                      )}
                    </button>
                    {index < totalSteps - 1 ? (
                      <span
                        className={cn(
                          "mx-1.5 h-px flex-1 sm:mx-2.5",
                          isComplete ? "bg-crystal-500/60" : "bg-ink/[0.08]",
                        )}
                      />
                    ) : null}
                  </div>
                  <span
                    className={cn(
                      "mt-2.5 block truncate text-[0.6rem] font-semibold transition-colors sm:text-[0.65rem]",
                      isActive
                        ? "text-ink"
                        : isComplete
                          ? "text-crystal-700"
                          : "text-ink/45",
                    )}
                  >
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="mt-5 h-1 overflow-hidden rounded-full bg-crystal-100">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-crystal-600 to-crystal-400"
              animate={{ width: `${progressPercent}%` }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            aria-label={booking.eyebrow}
            noValidate
            className="mt-8"
          >
            <motion.div
              key={step}
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 10, filter: "blur(2px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-[19rem]"
            >
                {step === 0 ? (
                  <fieldset
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={
                      errors.service ? "service-error" : "service-hint"
                    }
                  >
                    <legend className="sr-only">
                      {booking.selectService}
                    </legend>
                    {renderStepHeading(
                      booking.selectService,
                      booking.selectServiceHint,
                    )}
                    <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {services.map((service) => {
                        const Icon = serviceIcons[service.icon];
                        return (
                          <label key={service.slug} className="cursor-pointer">
                            <input
                              type="radio"
                              value={service.slug}
                              aria-required="true"
                              {...register("service")}
                              className="peer sr-only"
                            />
                            <span className="flex min-h-[4.4rem] items-center gap-3 rounded-2xl border border-ink/[0.08] bg-crystal-25/70 p-3 text-ink transition-all duration-200 hover:border-crystal-300 hover:bg-white peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-checked:shadow-[0_12px_25px_-18px_rgba(10,43,44,0.6)] peer-checked:[&_.check-icon]:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-crystal-500 peer-focus-visible:ring-offset-2">
                              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white text-crystal-700 ring-1 ring-ink/[0.04]">
                                <Icon className="size-4" strokeWidth={1.6} />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-[0.78rem] font-semibold leading-[1.3]">
                                  {service.title[locale]}
                                </span>
                                <span className="mt-1 block text-[0.56rem] opacity-45">
                                  {service.tagline[locale]}
                                </span>
                              </span>
                              <Check className="check-icon ms-auto size-3.5 shrink-0 opacity-0 transition-opacity" />
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.service ? (
                      <p
                        id="service-error"
                        role="alert"
                        className="mt-3 text-[0.72rem] font-medium text-[#a94444]"
                      >
                        {errors.service.message}
                      </p>
                    ) : null}
                    <span id="service-hint" className="sr-only">
                      {booking.selectServiceHint}
                    </span>
                  </fieldset>
                ) : null}

                {step === 1 ? (
                  <fieldset
                    aria-invalid={Boolean(errors.date)}
                    aria-describedby={
                      errors.date ? "date-error" : "date-hint"
                    }
                  >
                    <legend className="sr-only">{booking.selectDate}</legend>
                    {renderStepHeading(booking.selectDate, booking.selectDateHint)}
                    {!datesLoaded ? (
                      <div className="mt-5 grid grid-cols-5 gap-2">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <span
                            key={index}
                            className="h-[5.2rem] animate-pulse rounded-2xl bg-crystal-100"
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="no-scrollbar mt-5 flex snap-x gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible">
                        {availableDates.map((date) => (
                          <label
                            key={date.iso}
                            className="w-[4.6rem] shrink-0 cursor-pointer snap-start sm:w-auto"
                          >
                            <input
                              type="radio"
                              value={date.iso}
                              aria-required="true"
                              {...register("date", {
                                onChange: () => {
                                  setValue("time", "", {
                                    shouldValidate: false,
                                  });
                                },
                              })}
                              className="peer sr-only"
                            />
                            <span className="flex min-h-[5.2rem] flex-col items-center justify-center rounded-2xl border border-ink/[0.08] bg-crystal-25/70 px-2 py-3 text-ink transition-all duration-200 hover:border-crystal-300 hover:bg-white peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-crystal-500 peer-focus-visible:ring-offset-2">
                              <span className="text-[0.56rem] font-semibold uppercase tracking-[0.1em] opacity-45 rtl:tracking-normal">
                                {date.weekdayShort}
                              </span>
                              <span className="mt-1.5 text-[1.35rem] font-semibold leading-none tracking-[-0.04em]">
                                {date.dayNumber}
                              </span>
                              <span className="mt-1.5 text-[0.56rem] opacity-45">
                                {date.monthShort}
                              </span>
                            </span>
                          </label>
                        ))}
                      </div>
                    )}
                    {errors.date ? (
                      <p
                        id="date-error"
                        role="alert"
                        className="mt-3 text-[0.72rem] font-medium text-[#a94444]"
                      >
                        {errors.date.message}
                      </p>
                    ) : null}
                    <span id="date-hint" className="sr-only">
                      {booking.selectDateHint}
                    </span>
                  </fieldset>
                ) : null}

                {step === 2 ? (
                  <fieldset
                    aria-invalid={Boolean(errors.time)}
                    aria-describedby={
                      errors.time ? "time-error" : "time-hint"
                    }
                  >
                    <legend className="sr-only">{booking.selectTime}</legend>
                    {renderStepHeading(booking.selectTime, booking.selectTimeHint)}
                    {selectedDate ? (
                      <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-ink/[0.06] bg-crystal-50 px-3 py-1.5 text-[0.65rem] font-semibold text-crystal-800">
                        <CalendarDays className="size-3.5" />
                        {formatLongBookingDate(selectedDate.iso, locale)}
                      </div>
                    ) : null}

                    <div className="mt-5 space-y-5">
                      {groupedSlots.map((group) => (
                        <div key={group.key}>
                          <p className="text-[0.57rem] font-bold uppercase tracking-[0.16em] text-ink/46 rtl:tracking-normal">
                            {group.label}
                          </p>
                          <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-4">
                            {group.slots.map((slot) => (
                              <label
                                key={slot.time}
                                className="cursor-pointer"
                              >
                                <input
                                  type="radio"
                                  value={slot.time}
                                  aria-required="true"
                                  {...register("time")}
                                  className="peer sr-only"
                                />
                                <span
                                  dir="ltr"
                                  className="flex h-10 items-center justify-center rounded-xl border border-ink/[0.08] bg-crystal-25/70 text-[0.75rem] font-semibold text-ink/70 transition-all duration-200 hover:border-crystal-300 hover:bg-white peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-crystal-500 peer-focus-visible:ring-offset-2"
                                >
                                  {formatClockTime(slot.time, locale)}
                                </span>
                              </label>
                            ))}
                          </div>
                        </div>
                      ))}
                      {groupedSlots.length === 0 ? (
                        <p className="rounded-2xl border border-ink/[0.06] bg-crystal-25 p-4 text-sm text-ink/65">
                          {booking.noSlots}
                        </p>
                      ) : null}
                    </div>
                    {errors.time ? (
                      <p
                        id="time-error"
                        role="alert"
                        className="mt-3 text-[0.72rem] font-medium text-[#a94444]"
                      >
                        {errors.time.message}
                      </p>
                    ) : null}
                    <span id="time-hint" className="sr-only">
                      {booking.selectTimeHint}
                    </span>
                  </fieldset>
                ) : null}

                {step === 3 ? (
                  <div>
                    <h2
                      ref={stepHeadingRef}
                      tabIndex={-1}
                      className="text-[1.3rem] font-semibold tracking-[-0.035em] text-ink outline-none sm:text-[1.5rem]"
                    >
                      {booking.yourDetails}
                    </h2>
                    <p className="mt-2 text-[0.77rem] leading-6 text-ink/65">
                      {booking.yourDetailsHint}
                    </p>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="mb-1.5 block text-[0.72rem] font-semibold text-ink/68"
                        >
                          {booking.labels.name}
                          <span className="ms-1 text-gold-600">*</span>
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          autoComplete="name"
                          aria-required="true"
                          placeholder={booking.placeholders.name}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "name-error" : undefined
                          }
                          className="field-shell"
                          {...register("name")}
                        />
                        {errors.name ? (
                          <p
                            id="name-error"
                            role="alert"
                            className="mt-1.5 text-[0.69rem] font-medium text-[#a94444]"
                          >
                            {errors.name.message}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="mb-1.5 block text-[0.72rem] font-semibold text-ink/68"
                        >
                          {booking.labels.phone}
                          <span className="ms-1 text-gold-600">*</span>
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          dir="ltr"
                          aria-required="true"
                          placeholder={booking.placeholders.phone}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? "phone-error" : "phone-hint"
                          }
                          className="field-shell text-start"
                          {...register("phone")}
                        />
                        {errors.phone ? (
                          <p
                            id="phone-error"
                            role="alert"
                            className="mt-1.5 text-[0.69rem] font-medium text-[#a94444]"
                          >
                            {errors.phone.message}
                          </p>
                        ) : (
                          <p
                            id="phone-hint"
                            className="mt-1.5 text-[0.62rem] leading-5 text-ink/50"
                          >
                            {booking.phoneHint}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="booking-email"
                          className="mb-1.5 block text-[0.72rem] font-semibold text-ink/68"
                        >
                          {booking.labels.email}
                          <span className="ms-1 font-normal text-ink/45">
                            ({common.optional})
                          </span>
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          dir="ltr"
                          placeholder={booking.placeholders.email}
                          aria-invalid={Boolean(errors.email)}
                          className="field-shell text-start"
                          {...register("email")}
                        />
                        {errors.email ? (
                          <p
                            role="alert"
                            className="mt-1.5 text-[0.69rem] font-medium text-[#a94444]"
                          >
                            {errors.email.message}
                          </p>
                        ) : null}
                      </div>

                      <div className="sm:col-span-2">
                        <div className="mb-1.5 flex items-center justify-between gap-3">
                          <label
                            htmlFor="booking-notes"
                            className="block text-[0.72rem] font-semibold text-ink/68"
                          >
                            {booking.labels.notes}
                          </label>
                          <span className="text-[0.58rem] text-ink/42">
                            {values.notes.length}/500
                          </span>
                        </div>
                        <textarea
                          id="booking-notes"
                          rows={3}
                          placeholder={booking.placeholders.notes}
                          aria-invalid={Boolean(errors.notes)}
                          className="field-shell resize-none"
                          {...register("notes")}
                        />
                        {errors.notes ? (
                          <p
                            role="alert"
                            className="mt-1.5 text-[0.69rem] font-medium text-[#a94444]"
                          >
                            {errors.notes.message}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="mt-5">
                      <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-ink/[0.06] bg-crystal-25/70 p-3.5">
                        <input
                          type="checkbox"
                          aria-required="true"
                          aria-invalid={Boolean(errors.consent)}
                          aria-describedby={
                            errors.consent ? "consent-error" : undefined
                          }
                          {...register("consent")}
                          className="peer sr-only"
                        />
                        <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-[0.3rem] border border-ink/18 bg-white text-white transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:[&>svg]:opacity-100 peer-focus-visible:ring-2 peer-focus-visible:ring-crystal-500 peer-focus-visible:ring-offset-2">
                          <Check className="size-3 opacity-0 transition-opacity" strokeWidth={3} />
                        </span>
                        <span className="text-[0.69rem] leading-5 text-ink/65">
                          {booking.labels.consent}
                        </span>
                      </label>
                      {errors.consent ? (
                        <p
                          id="consent-error"
                          role="alert"
                          className="mt-2 text-[0.69rem] font-medium text-[#a94444]"
                        >
                          {errors.consent.message}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : null}
            </motion.div>

            <div className="mt-7 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-ink/[0.07] pt-5 sm:flex-row sm:items-center">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={goBack}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 text-[0.75rem] font-semibold text-ink/60 transition-colors hover:bg-crystal-50 hover:text-ink"
                >
                  <ArrowLeft className="size-3.5 rtl-flip" />
                  {common.back}
                </button>
              ) : (
                <span className="hidden sm:block" />
              )}

              {step < totalSteps - 1 ? (
                <button
                  type="button"
                  onClick={(event) => {
                    event.preventDefault();
                    void goForward();
                  }}
                  className={buttonStyles({
                    variant: "primary",
                    size: "md",
                    className: "group w-full sm:w-auto",
                  })}
                >
                  {common.next}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl-flip" />
                </button>
              ) : (
                <button
                  type="submit"
                  className={buttonStyles({
                    variant: "primary",
                    size: "md",
                    className: "group w-full sm:w-auto",
                  })}
                >
                  {common.submit}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl-flip" />
                </button>
              )}
            </div>
          </form>

          <p className="mt-4 text-center text-[0.58rem] leading-5 text-ink/26">
            {booking.demoNote}
          </p>
        </>
      ) : (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
        >
          <div className="flex flex-col items-center text-center">
            <motion.span
              initial={
                prefersReducedMotion ? false : { scale: 0.65, opacity: 0 }
              }
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.05,
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative grid size-16 place-items-center rounded-full bg-crystal-100 text-crystal-800 ring-8 ring-crystal-50"
            >
              <span className="absolute inset-0 animate-pulse-ring rounded-full border border-crystal-400/40" />
              <Check className="size-7" strokeWidth={2.2} />
            </motion.span>
            <span className="eyebrow mt-6 text-crystal-700">
              <Sparkles className="size-3.5 text-gold-500" />
              {booking.success.eyebrow}
            </span>
            <h2
              ref={successHeadingRef}
              tabIndex={-1}
              className="mt-4 text-[1.8rem] font-semibold leading-[1.15] tracking-[-0.045em] text-ink outline-none sm:text-[2.2rem]"
            >
              {booking.success.title}
            </h2>
            <p className="mt-3 max-w-md text-[0.84rem] leading-7 text-ink/65">
              {booking.success.description}
            </p>
          </div>

          <dl className="mt-7 divide-y divide-ink/[0.06] rounded-2xl border border-ink/[0.07] bg-crystal-25/70 p-1 text-start">
            {[
              {
                label: booking.summary.service,
                value:
                  selectedService?.title[locale] ??
                  booking.summary.notSelected,
                icon: CalendarDays,
              },
              {
                label: booking.summary.date,
                value: selectedDateLabel,
                icon: CalendarDays,
              },
              {
                label: booking.summary.time,
                value: selectedTimeLabel,
                icon: Clock,
              },
              {
                label: booking.summary.name,
                value: values.name,
                icon: ShieldCheck,
              },
              {
                label: booking.summary.phone,
                value: values.phone,
                icon: Phone,
              },
            ].map((row) => {
              const Icon = row.icon;
              return (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 px-3 py-3"
                >
                  <dt className="flex items-center gap-2 text-[0.67rem] font-medium text-ink/52">
                    <Icon className="size-3.5" strokeWidth={1.7} />
                    {row.label}
                  </dt>
                  <dd
                    className={cn(
                      "text-end text-[0.75rem] font-semibold text-ink",
                      row.label === booking.summary.phone && "font-mono",
                    )}
                    dir={row.label === booking.summary.phone ? "ltr" : undefined}
                  >
                    {row.value}
                  </dd>
                </div>
              );
            })}
          </dl>

          <div className="mt-6 grid gap-2.5 sm:grid-cols-[1.4fr_1fr]">
            <a
              href={whatsappUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonStyles({
                variant: "primary",
                size: "md",
                className:
                  "w-full bg-[#128c7e] text-white shadow-[0_16px_30px_-18px_rgba(18,140,126,0.7)] hover:bg-[#0f7b6f]",
              })}
            >
              <WhatsAppGlyph className="size-4.5" />
              {booking.success.whatsappCta}
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setStep(3);
              }}
              className={buttonStyles({
                variant: "secondary",
                size: "md",
                className: "w-full",
              })}
            >
              {booking.success.edit}
            </button>
          </div>

          <p className="mt-4 text-center text-[0.62rem] leading-5 text-ink/46">
            {booking.success.note}
          </p>
          <p className="mt-1 text-center text-[0.58rem] text-ink/24">
            {booking.demoNote}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-ink/[0.06] pt-5">
            <span className="text-[0.63rem] text-ink/46">
              {booking.side.title}
            </span>
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-1.5 text-[0.65rem] font-semibold text-crystal-700"
            >
              <Phone className="size-3" />
              {common.callNow}
            </a>
            <a
              href={whatsappUrl(dictionary.whatsapp.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[0.65rem] font-semibold text-[#128c7e]"
            >
              <MessageCircle className="size-3" />
              {common.whatsapp}
            </a>
          </div>
        </motion.div>
      )}
    </div>
  );
}
