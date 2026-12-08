import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  Armchair,
  ArrowUpRight,
  Car,
  Clock3,
  ScanLine,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import type { Dictionary } from "@/messages/en";
import type { Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const featureIcons: LucideIcon[] = [
  ScanLine,
  Stethoscope,
  Armchair,
  Clock3,
  Car,
  Accessibility,
];

type WhyUsProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function WhyUs({ locale, dictionary }: WhyUsProps) {
  const { why, common } = dictionary;
  const homeHref = `/${locale}`;

  return (
    <section
      id="why-crystal"
      aria-labelledby="why-heading"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-24 text-white sm:py-28 lg:scroll-mt-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse at 10% 8%, rgba(64,168,163,0.22), transparent 40%), radial-gradient(ellipse at 90% 78%, rgba(194,152,80,0.13), transparent 38%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.7) 0.7px, transparent 0.7px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse at center, black, transparent 72%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -end-40 top-24 size-[34rem] rounded-full border border-white/[0.05]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.58fr] lg:items-end">
          <SectionHeading
            eyebrow={why.eyebrow}
            title={why.title}
            description={why.description}
            tone="light"
            headingId="why-heading"
          />
          <Reveal delay={0.16} className="lg:pb-1">
            <div className="gold-hairline mb-6 w-full max-w-xs opacity-60" />
            <p className="max-w-sm text-[0.83rem] leading-7 text-white/60">
              {why.ctaNote}
            </p>
            <Link
              href={`${homeHref}#book`}
              className="group mt-5 inline-flex items-center gap-2 text-[0.78rem] font-semibold text-gold-200 transition-colors hover:text-gold-100"
            >
              {common.bookConsultation}
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl-flip" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5" y={30}>
            <div className="relative h-[29rem] overflow-hidden rounded-[2rem] border border-white/10 bg-crystal-950 sm:h-[34rem] lg:h-full lg:min-h-[38rem]">
              <Image
                src="/images/clinic-interior.jpg"
                alt={why.imageAlt}
                fill
                sizes="(max-width: 1024px) 92vw, 460px"
                className="object-cover object-[52%_55%]"
              />
              <div
                className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,34,35,0.96)_0%,rgba(7,34,35,0.33)_46%,rgba(7,34,35,0.04)_78%)]"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-br from-crystal-700/10 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span className="eyebrow text-gold-300/90">
                  <span className="size-1 rounded-full bg-gold-300" />
                  {why.imageEyebrow}
                </span>
                <h3 className="mt-4 max-w-xs text-[1.7rem] font-semibold leading-[1.18] tracking-[-0.04em] text-white">
                  {why.imageTitle}
                </h3>
                <p className="mt-3 max-w-sm text-[0.82rem] leading-6 text-white/62">
                  {why.imageText}
                </p>
                <div className="mt-6 border-t border-white/12 pt-5">
                  <p className="max-w-sm text-[0.9rem] font-medium italic leading-6 text-white/70">
                    “{why.imageQuote}”
                  </p>
                </div>
              </div>
              <div
                className="absolute end-5 top-5 grid size-12 place-items-center rounded-full border border-white/15 bg-white/[0.08] backdrop-blur-md"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="size-5 text-gold-300" fill="none">
                  <path
                    d="M12 3c.5 4.8 2.2 6.5 7 7-4.8.5-6.5 2.2-7 7-.5-4.8-2.2-6.5-7-7 4.8-.5 6.5-2.2 7-7Z"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                </svg>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {why.features.map((feature, index) => {
              const Icon = featureIcons[index % featureIcons.length];
              return (
                <Reveal
                  key={feature.title}
                  delay={0.06 + index * 0.055}
                  className="h-full"
                >
                  <article className="group relative flex h-full min-h-[11.5rem] flex-col justify-between overflow-hidden rounded-[1.5rem] border border-white/[0.09] bg-white/[0.035] p-5 transition-colors duration-500 hover:border-gold-300/20 hover:bg-white/[0.06] sm:p-6">
                    <div className="flex items-start justify-between">
                      <span className="grid size-10 place-items-center rounded-xl bg-white/[0.055] text-gold-300 ring-1 ring-white/[0.07] transition-transform duration-500 group-hover:-rotate-3">
                        <Icon className="size-[1.15rem]" strokeWidth={1.5} />
                      </span>
                      <span className="text-[0.57rem] font-semibold tracking-[0.14em] text-white/20">
                        0{index + 1}
                      </span>
                    </div>
                    <div className="mt-6">
                      <h3 className="text-[0.96rem] font-semibold text-white/90">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-[0.76rem] leading-6 text-white/58">
                        {feature.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
