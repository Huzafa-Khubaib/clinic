"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
} from "lucide-react";
import { useState } from "react";
import { googleReviewsUrl, site } from "@/data/site";
import { testimonials } from "@/data/testimonials";
import type { Dictionary } from "@/messages/en";
import type { Locale } from "@/lib/i18n";
import { interpolate } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { StarRating } from "@/components/ui/StarRating";

function GoogleGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M21.6 12.23c0-.71-.06-1.4-.18-2.05H12v3.87h5.38a4.6 4.6 0 0 1-1.99 3.02v2.51h3.23c1.89-1.74 2.98-4.3 2.98-7.35Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 4.96-.9 6.62-2.42l-3.23-2.51c-.9.6-2.04.96-3.39.96-2.61 0-4.82-1.76-5.61-4.13H3.06v2.59A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.39 13.9A6.02 6.02 0 0 1 6.08 12c0-.66.11-1.3.31-1.9V7.51H3.06A10 10 0 0 0 2 12c0 1.61.39 3.13 1.06 4.49l3.33-2.59Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.98c1.47 0 2.79.5 3.83 1.5l2.87-2.87A9.62 9.62 0 0 0 12 2a10 10 0 0 0-8.94 5.51l3.33 2.59C7.18 7.73 9.39 5.98 12 5.98Z"
      />
    </svg>
  );
}

type ReviewsSectionProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function ReviewsSection({ locale, dictionary }: ReviewsSectionProps) {
  const { reviews, common } = dictionary;
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const testimonial = testimonials[activeIndex];

  const goToPrevious = () => {
    setActiveIndex((index) =>
      index === 0 ? testimonials.length - 1 : index - 1,
    );
  };

  const goToNext = () => {
    setActiveIndex((index) =>
      index === testimonials.length - 1 ? 0 : index + 1,
    );
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative scroll-mt-24 overflow-hidden bg-crystal-50/80 py-24 sm:py-28 lg:scroll-mt-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute -start-24 top-1/3 size-80 rounded-full bg-crystal-200/35 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -end-24 top-10 size-72 rounded-full bg-gold-200/25 blur-[100px]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <SectionHeading
          eyebrow={reviews.eyebrow}
          title={reviews.title}
          description={reviews.description}
          headingId="reviews-heading"
        />

        <div className="mt-14 grid gap-5 sm:mt-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-6">
          <Reveal>
            <aside className="relative flex h-full min-h-[22rem] flex-col overflow-hidden rounded-[1.8rem] bg-ink p-7 text-white shadow-[0_30px_70px_-40px_rgba(9,45,46,0.6)] sm:p-8">
              <div
                className="pointer-events-none absolute -end-20 -top-20 size-64 rounded-full border border-white/[0.06]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -end-10 top-8 size-40 rounded-full bg-gold-300/[0.08] blur-3xl"
                aria-hidden="true"
              />
              <div className="relative flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-white p-2 shadow-[0_6px_20px_rgba(0,0,0,0.18)]">
                  <GoogleGlyph className="size-5" />
                </span>
                <div>
                  <p className="text-[0.7rem] font-semibold text-white/88">
                    {reviews.googleLabel}
                  </p>
                  <p className="text-[0.6rem] text-white/52">
                    {reviews.reviewCount}
                  </p>
                </div>
              </div>

              <div className="relative mt-10 flex items-end gap-3">
                <span className="text-[4.5rem] font-semibold leading-[0.8] tracking-[-0.08em] text-white sm:text-[5.2rem]">
                  {site.rating.toFixed(1)}
                </span>
                <span className="mb-1 text-[0.8rem] font-medium text-white/50">
                  {reviews.ratingOf}
                </span>
              </div>
              <div className="relative mt-4">
                <StarRating
                  rating={site.rating}
                  label={`${site.rating} ${reviews.ratingOf}`}
                  tone="light"
                  starClassName="size-4.5"
                />
              </div>

              <div className="relative mt-auto border-t border-white/10 pt-5">
                <p className="text-[0.7rem] font-medium text-white/58">
                  {site.reviewCount} {reviews.googleLabel}
                </p>
                <a
                  href={googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3 inline-flex items-center gap-2 text-[0.72rem] font-semibold text-gold-200 transition-colors hover:text-gold-100"
                >
                  {reviews.viewOnGoogle}
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl-flip" />
                </a>
              </div>
            </aside>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <div
              className="glass-panel flex h-full min-h-[22rem] flex-col rounded-[1.8rem] p-6 sm:p-9 lg:p-10"
              role="region"
              aria-roledescription="carousel"
              aria-label={reviews.carouselLabel}
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-ink/[0.07] bg-white/65 px-3 py-1.5 text-[0.52rem] font-bold uppercase tracking-[0.16em] text-ink/50 rtl:tracking-normal">
                  {common.sample}
                </span>
                <Quote
                  className="size-8 text-crystal-200"
                  strokeWidth={1.1}
                  aria-hidden="true"
                />
              </div>

              <div className="relative mt-6 flex-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.figure
                    key={testimonial.id}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: 14, filter: "blur(2px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -10, filter: "blur(2px)" }
                    }
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    aria-live="polite"
                    aria-atomic="true"
                    className="flex h-full flex-col"
                  >
                    <div className="flex items-center gap-1 text-gold-400">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          className={cn(
                            "size-3.5",
                            index < testimonial.rating
                              ? "fill-current"
                              : "fill-transparent text-ink/12",
                          )}
                          strokeWidth={1.4}
                        />
                      ))}
                    </div>

                    <blockquote className="mt-6 flex-1">
                      <p className="text-[1.18rem] font-medium leading-[1.65] tracking-[-0.025em] text-ink/78 sm:text-[1.45rem] sm:leading-[1.6]">
                        “{testimonial.quote[locale]}”
                      </p>
                    </blockquote>

                    <figcaption className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-ink/[0.07] pt-5">
                      <div className="flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-full bg-crystal-100 text-[0.82rem] font-semibold text-crystal-800">
                          {testimonial.initial}
                        </span>
                        <span>
                          <span className="block text-[0.8rem] font-semibold text-ink">
                            {testimonial.author[locale]}
                          </span>
                          <span className="mt-0.5 block text-[0.62rem] text-ink/50">
                            {reviews.verified}
                          </span>
                        </span>
                      </div>
                      <span className="rounded-full border border-ink/[0.06] bg-white/70 px-3 py-1.5 text-[0.6rem] font-semibold text-crystal-700">
                        {testimonial.treatment[locale]}
                      </span>
                    </figcaption>
                  </motion.figure>
                </AnimatePresence>
              </div>

              <div className="mt-7 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={interpolate(reviews.slideLabel, {
                        current: index + 1,
                        total: testimonials.length,
                      })}
                      aria-current={activeIndex === index}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        activeIndex === index
                          ? "w-7 bg-crystal-700"
                          : "w-1.5 bg-ink/15 hover:bg-ink/25",
                      )}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goToPrevious}
                    aria-label={reviews.previous}
                    className="grid size-9 place-items-center rounded-full border border-ink/[0.08] bg-white/60 text-ink/62 transition-colors hover:bg-white hover:text-ink"
                  >
                    <ChevronLeft className="size-4 rtl-flip" />
                  </button>
                  <button
                    type="button"
                    onClick={goToNext}
                    aria-label={reviews.next}
                    className="grid size-9 place-items-center rounded-full border border-ink/[0.08] bg-white/60 text-ink/62 transition-colors hover:bg-white hover:text-ink"
                  >
                    <ChevronRight className="size-4 rtl-flip" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mt-5 max-w-3xl text-[0.64rem] leading-5 text-ink/45">
          {reviews.note}
        </p>
      </div>
    </section>
  );
}
