"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Clock,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import type { Dictionary } from "@/messages/en";
import type { Locale } from "@/lib/i18n";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { StarRating } from "@/components/ui/StarRating";
import { buttonStyles } from "@/components/ui/Button";

type HeroProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function Hero({ locale, dictionary }: HeroProps) {
  const { hero, common, reviews } = dictionary;
  const prefersReducedMotion = useReducedMotion();
  const homeHref = `/${locale}`;

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  const ratingLabel = `${site.rating.toFixed(1)} ${reviews.ratingOf}`;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(145deg,#fbfefd_0%,#eff9f7_46%,#f9fcfb_100%)]"
    >
      <div
        className="pointer-events-none absolute inset-0 fine-grid opacity-60 [mask-image:radial-gradient(ellipse_at_68%_42%,black,transparent_68%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -start-48 top-16 size-[34rem] rounded-full bg-crystal-200/35 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -end-28 top-1/3 size-[28rem] rounded-full bg-gold-200/30 blur-[100px]"
        aria-hidden="true"
      />

      <div className="container-shell relative pb-16 pt-12 sm:pb-20 sm:pt-16 lg:min-h-[calc(100vh-8rem)] lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 xl:gap-14">
          <motion.div
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            transition={{ staggerChildren: 0.09, delayChildren: 0.08 }}
            className="relative z-10"
          >
            <motion.div variants={fadeUp} transition={{ duration: 0.7 }}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-crystal-900/[0.08] bg-white/65 px-3.5 py-2 text-[0.66rem] font-semibold tracking-[0.14em] text-crystal-800 shadow-[0_6px_24px_-18px_rgba(9,45,46,0.4)] backdrop-blur-md">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold-400 opacity-60" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-gold-400" />
                </span>
                <span className="rtl:tracking-normal">{hero.eyebrow}</span>
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              aria-label={`${hero.titleLead} ${hero.titleAccent} ${hero.titleEnd}`}
              variants={fadeUp}
              transition={{ duration: 0.4 }}
              className="display-hero mt-7 max-w-[44rem] text-ink"
            >
              <span className="block">{hero.titleLead}</span>
              <span className="relative mt-1 block w-fit text-gradient-teal">
                {hero.titleAccent}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 14"
                  className="absolute -bottom-2 start-0 h-3 w-[74%] text-gold-300/80"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 10.2C52 4.4 158 2.2 238 7.6"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="mt-1 block">{hero.titleEnd}</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="mt-8 max-w-[34rem] text-[0.98rem] leading-7 text-ink/65 sm:text-[1.04rem] sm:leading-8"
            >
              {hero.subtext}
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link
                href={`${homeHref}#book`}
                className={buttonStyles({
                  variant: "primary",
                  size: "lg",
                  className: "group sm:min-w-[11.5rem]",
                })}
              >
                <CalendarDays className="size-4" strokeWidth={1.8} />
                {common.bookAppointment}
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl-flip" />
              </Link>
              <a
                href={whatsappUrl(dictionary.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonStyles({
                  variant: "secondary",
                  size: "lg",
                  className: "group",
                })}
              >
                <MessageCircle className="size-4 text-[#128c7e]" strokeWidth={1.8} />
                {common.whatsappUs}
              </a>
            </motion.div>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="mt-4 flex items-center gap-2 text-[0.72rem] font-medium text-ink/55"
            >
              <span className="size-1 rounded-full bg-crystal-400" />
              {hero.responseNote}
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-ink/[0.08] pt-6"
            >
              <div className="flex items-center gap-3">
                <span className="text-[1.55rem] font-semibold tracking-[-0.05em] text-ink">
                  {hero.ratingValue}
                </span>
                <span className="flex flex-col gap-1">
                  <StarRating rating={site.rating} label={ratingLabel} />
                  <span className="text-[0.66rem] font-medium text-ink/55">
                    {hero.reviewsValue} {hero.reviewsLabel}
                  </span>
                </span>
              </div>
              <span className="hidden h-8 w-px bg-ink/[0.08] sm:block" />
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-full bg-crystal-100 text-crystal-700">
                  <BadgeCheck className="size-4" strokeWidth={1.8} />
                </span>
                <span className="flex flex-col">
                  <span className="text-[0.74rem] font-semibold text-ink/75">
                    {hero.specialistsTitle}
                  </span>
                  <span className="text-[0.64rem] text-ink/55">
                    {hero.specialistsSub}
                  </span>
                </span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, x: 32, scale: 0.97 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[31rem] lg:max-w-[34rem]"
          >
            <div
              className="absolute inset-x-8 -bottom-6 top-20 rounded-[12rem] border border-gold-300/40"
              aria-hidden="true"
            />
            <div
              className="absolute -end-8 top-[16%] hidden size-36 rounded-full border border-crystal-300/35 lg:block"
              aria-hidden="true"
            />
            <div
              className="absolute -start-5 top-[36%] hidden h-28 w-px bg-gradient-to-b from-transparent via-gold-300 to-transparent lg:block"
              aria-hidden="true"
            />

            <div className="relative mx-auto aspect-[0.82] w-full max-w-[29rem] overflow-hidden rounded-[13rem_13rem_2.5rem_2.5rem] bg-crystal-100 shadow-[0_45px_90px_-44px_rgba(9,45,46,0.55)] ring-1 ring-white/80">
              <Image
                src="/images/hero-smile.jpg"
                alt={hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 86vw, 430px"
                className="object-cover object-[50%_28%]"
                style={{
                  filter:
                    "saturate(0.78) contrast(1.02) brightness(1.015)",
                }}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/[0.02] to-crystal-100/10"
                aria-hidden="true"
              />
              <div
                className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-white/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 start-5 end-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-white/65">
                    {dictionary.brand.descriptor}
                  </p>
                  <p className="mt-1.5 max-w-[15rem] text-[0.82rem] font-medium leading-5 text-white">
                    {hero.floatingDoctorNote}
                  </p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md">
                  <Sparkles className="size-4" strokeWidth={1.5} />
                </span>
              </div>
            </div>

            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -8, 0] }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="glass-panel absolute -start-3 top-16 rounded-2xl px-4 py-3.5 sm:-start-8 sm:top-20"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-full bg-crystal-100 text-crystal-700">
                  <Clock className="size-4" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="text-[0.74rem] font-semibold text-ink">
                    {hero.openBadgeTitle}
                  </p>
                  <p className="mt-0.5 text-[0.64rem] text-ink/65">
                    {hero.openBadgeSub}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, 9, 0] }
              }
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              }}
              className="glass-panel absolute -bottom-6 end-0 w-[15.5rem] rounded-[1.4rem] bg-white/95 p-4 sm:-end-7"
            >
              <div className="flex items-center justify-between">
                <span className="text-[0.56rem] font-bold uppercase tracking-[0.18em] text-crystal-700/65">
                  {hero.floatingTreatmentLabel}
                </span>
                <svg
                  viewBox="0 0 24 24"
                  className="size-4 text-gold-500"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 3c.5 4.8 2.2 6.5 7 7-4.8.5-6.5 2.2-7 7-.5-4.8-2.2-6.5-7-7 4.8-.5 6.5-2.2 7-7Z"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                </svg>
              </div>
              <p className="mt-2 text-[1.05rem] font-semibold tracking-[-0.03em] text-ink">
                {hero.floatingTreatmentTitle}
              </p>
              <p className="mt-1 text-[0.65rem] leading-4.5 text-ink/65">
                {hero.floatingTreatmentText}
              </p>
              <Link
                href={`${homeHref}/services/veneers-hollywood-smile`}
                className="mt-3 flex items-center justify-between border-t border-ink/[0.07] pt-2.5 text-[0.62rem] font-semibold text-crystal-700"
              >
                {common.learnMore}
                <ArrowUpRight className="size-3 rtl-flip" />
              </Link>
            </motion.div>

            <div
              className="absolute -end-2 top-8 grid size-12 place-items-center rounded-full border border-white/80 bg-white/75 text-gold-500 shadow-soft backdrop-blur-md sm:-end-4 sm:size-14"
              aria-hidden="true"
            >
              <Sparkles className="size-5" strokeWidth={1.4} />
            </div>
          </motion.div>
        </div>

        <div className="mt-16 hidden items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-ink/42 lg:flex">
          <span className="h-px w-10 bg-ink/15" />
          {hero.scrollHint}
        </div>
      </div>
    </section>
  );
}
