import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { Dictionary } from "@/messages/en";
import type { Locale } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { BeforeAfterSlider } from "@/components/sections/BeforeAfterSlider";

type TransformationProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function Transformation({ locale, dictionary }: TransformationProps) {
  const { transformation } = dictionary;
  const homeHref = `/${locale}`;

  return (
    <section
      id="results"
      aria-labelledby="results-heading"
      className="relative scroll-mt-24 overflow-hidden bg-crystal-50/75 py-24 sm:py-28 lg:scroll-mt-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute -end-32 top-20 size-[30rem] rounded-full bg-gold-200/20 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 dot-grid opacity-25 [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_68%)]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <SectionHeading
          eyebrow={transformation.eyebrow}
          title={transformation.title}
          description={transformation.description}
          align="center"
          headingId="results-heading"
          className="mx-auto max-w-3xl"
        />

        <div className="mt-14 grid items-center gap-8 sm:mt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <Reveal y={30}>
            <div className="relative">
              <div
                className="absolute -inset-3 rounded-[2.1rem] border border-white/70"
                aria-hidden="true"
              />
              <BeforeAfterSlider copy={transformation} />
              <p className="mt-4 max-w-xl text-[0.66rem] leading-5 text-ink/50">
                {transformation.note}
              </p>
            </div>
          </Reveal>

          <div className="lg:ps-4">
            <Reveal delay={0.08}>
              <div className="glass-panel rounded-[1.8rem] p-6 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-9 place-items-center rounded-full bg-crystal-100 text-crystal-700">
                    <Sparkles className="size-4" strokeWidth={1.6} />
                  </span>
                  <span className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-crystal-700/70">
                    {transformation.eyebrow}
                  </span>
                </div>

                <div className="mt-7 space-y-6">
                  {transformation.points.map((point, index) => (
                    <div
                      key={point.title}
                      className="grid grid-cols-[auto_1fr] gap-4"
                    >
                      <span className="mt-0.5 text-[0.68rem] font-semibold tracking-[0.12em] text-gold-600">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="text-[0.94rem] font-semibold text-ink">
                          {point.title}
                        </h3>
                        <p className="mt-1.5 text-[0.79rem] leading-6 text-ink/65">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-t border-ink/[0.07] pt-6">
                  <Link
                    href={`${homeHref}#book`}
                    className="group inline-flex w-full items-center justify-between rounded-2xl bg-ink px-5 py-4 text-[0.8rem] font-semibold text-white transition-colors hover:bg-crystal-800"
                  >
                    {transformation.cta}
                    <span className="grid size-7 place-items-center rounded-full bg-white/10">
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl-flip" />
                    </span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
