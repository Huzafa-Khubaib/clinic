import {
  ArrowUpRight,
  Check,
  Clock,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import type { Dictionary } from "@/messages/en";
import type { Locale } from "@/lib/i18n";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { BookingForm } from "@/components/booking/BookingForm";

type BookingSectionProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function BookingSection({ locale, dictionary }: BookingSectionProps) {
  const { booking, common } = dictionary;

  return (
    <section
      id="book"
      aria-labelledby="booking-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[linear-gradient(140deg,#fbfefd_0%,#eef8f6_48%,#f8fbfa_100%)] py-24 sm:py-28 lg:scroll-mt-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 fine-grid opacity-50 [mask-image:radial-gradient(ellipse_at_58%_48%,black,transparent_66%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -end-20 top-24 size-[26rem] rounded-full bg-gold-200/25 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -start-24 bottom-0 size-[26rem] rounded-full bg-crystal-200/30 blur-[100px]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <SectionHeading
          eyebrow={booking.eyebrow}
          title={booking.title}
          description={booking.description}
          align="center"
          headingId="booking-heading"
          className="mx-auto max-w-3xl"
        />

        <div className="mt-12 grid items-start gap-5 sm:mt-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-6">
          <Reveal className="order-2 h-full lg:order-1" delay={0.06}>
            <aside className="relative flex h-full flex-col overflow-hidden rounded-[1.9rem] bg-ink p-6 text-white shadow-[0_35px_80px_-50px_rgba(9,45,46,0.65)] sm:p-8 lg:sticky lg:top-28">
              <div
                className="pointer-events-none absolute -end-16 -top-20 size-60 rounded-full border border-white/[0.07]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -end-2 top-4 size-40 rounded-full bg-gold-300/[0.09] blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <span className="eyebrow text-gold-300">
                  <Sparkles className="size-3.5" />
                  {booking.side.eyebrow}
                </span>
                <h3 className="mt-5 max-w-xs text-[1.65rem] font-semibold leading-[1.2] tracking-[-0.04em] text-white sm:text-[1.9rem]">
                  {booking.side.title}
                </h3>
                <p className="mt-3 text-[0.82rem] leading-7 text-white/60">
                  {booking.side.text}
                </p>

                <div className="mt-7 space-y-2.5">
                  <a
                    href={site.phoneHref}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.1] bg-white/[0.05] px-4 py-3.5 transition-colors hover:border-white/20 hover:bg-white/[0.08]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid size-8 place-items-center rounded-full bg-white/[0.07] text-gold-300">
                        <Phone className="size-3.5" strokeWidth={1.7} />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-[0.75rem] font-semibold text-white/80">
                          {common.callNow}
                        </span>
                        <span
                          dir="ltr"
                          className="mt-0.5 text-[0.64rem] font-medium tracking-wide text-white/36"
                        >
                          {site.phone}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="size-3.5 text-white/44 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl-flip" />
                  </a>
                  <a
                    href={whatsappUrl(dictionary.whatsapp.defaultMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.1] bg-white/[0.05] px-4 py-3.5 transition-colors hover:border-white/20 hover:bg-white/[0.08]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid size-8 place-items-center rounded-full bg-[#128c7e]/20 text-[#5bd6c5]">
                        <MessageCircle className="size-3.5" strokeWidth={1.7} />
                      </span>
                      <span className="text-[0.75rem] font-semibold text-white/80">
                        {booking.side.whatsapp}
                      </span>
                    </span>
                    <ArrowUpRight className="size-3.5 text-white/44 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl-flip" />
                  </a>
                </div>

                <div className="mt-8 border-t border-white/[0.1] pt-6">
                  <h4 className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold-300/75 rtl:tracking-normal">
                    {booking.side.expectTitle}
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {booking.side.expectations.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[0.76rem] leading-6 text-white/62"
                      >
                        <span className="mt-1 grid size-4 shrink-0 place-items-center rounded-full bg-crystal-400/15 text-crystal-300">
                          <Check className="size-2.5" strokeWidth={2.5} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative mt-auto border-t border-white/[0.1] pt-6 lg:mt-8">
                <div className="flex items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gold-300/75 rtl:tracking-normal">
                  <Clock className="size-3.5" />
                  {booking.side.hoursTitle}
                </div>
                <p className="mt-3 text-[0.78rem] font-semibold text-white/75">
                  {booking.side.hoursValue}
                </p>
                <p className="mt-1 text-[0.72rem] text-white/52">
                  {booking.side.hoursValue2}
                </p>
                <p className="mt-4 text-[0.58rem] leading-5 text-white/25">
                  {booking.side.timezone}
                </p>
              </div>
            </aside>
          </Reveal>

          <Reveal className="order-1 h-full lg:order-2" delay={0.12}>
            <BookingForm locale={locale} dictionary={dictionary} />
          </Reveal>
        </div>

        <p className="mt-5 text-center text-[0.63rem] leading-5 text-ink/27">
          {dictionary.contact.payments}
        </p>
      </div>
    </section>
  );
}
