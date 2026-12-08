import { site } from "@/data/site";
import { services } from "@/data/services";
import type { Dictionary } from "@/messages/en";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

type TrustStatsProps = {
  dictionary: Dictionary;
};

export function TrustStats({ dictionary }: TrustStatsProps) {
  const { stats } = dictionary;
  const openDays = site.hours.filter((day) => day.open).length;

  const metrics = [
    {
      value: site.rating,
      decimals: 1,
      suffix: "",
      label: stats.ratingLabel,
      meta: "/ 5",
    },
    {
      value: site.reviewCount,
      decimals: 0,
      suffix: "",
      label: stats.reviewsLabel,
      meta: null,
    },
    {
      value: services.length,
      decimals: 0,
      suffix: "",
      label: stats.treatmentsLabel,
      meta: null,
    },
    {
      value: openDays,
      decimals: 0,
      suffix: "",
      label: stats.daysLabel,
      meta: null,
    },
  ];

  return (
    <section
      aria-label={stats.eyebrow}
      className="relative z-10 bg-white pb-8 pt-0 sm:pb-10"
    >
      <div className="container-shell">
        <Reveal y={18}>
          <div className="relative -mt-2 overflow-hidden rounded-[1.75rem] border border-ink/[0.06] bg-white shadow-[0_30px_80px_-46px_rgba(9,45,46,0.32)]">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-300/70 to-transparent"
              aria-hidden="true"
            />
            <div className="grid grid-cols-2 divide-x divide-ink/[0.06] lg:grid-cols-4">
              {metrics.map((metric, index) => (
                <div
                  key={metric.label}
                  className="relative flex flex-col items-center justify-center px-4 py-7 text-center sm:py-8"
                >
                  <div className="flex items-start">
                    <span className="text-[2rem] font-semibold leading-none tracking-[-0.06em] text-ink sm:text-[2.5rem]">
                      <AnimatedCounter
                        value={metric.value}
                        decimals={metric.decimals}
                      />
                    </span>
                    {metric.meta ? (
                      <span className="ms-1 mt-1 text-[0.62rem] font-semibold text-ink/45">
                        {metric.meta}
                      </span>
                    ) : null}
                  </div>
                  <span className="mt-3 text-[0.61rem] font-semibold uppercase tracking-[0.16em] text-ink/55 rtl:tracking-normal">
                    {metric.label}
                  </span>
                  <span className="absolute inset-y-4 start-0 hidden w-px bg-transparent first:hidden lg:block" />
                  <span
                    className="absolute bottom-0 start-1/2 h-px w-8 -translate-x-1/2 bg-gold-300/0 rtl:translate-x-1/2"
                    aria-hidden="true"
                    style={{ transitionDelay: `${index * 50}ms` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <p className="mt-5 text-center text-[0.66rem] font-medium tracking-[0.02em] text-ink/50">
          {stats.note}
        </p>
      </div>
    </section>
  );
}
