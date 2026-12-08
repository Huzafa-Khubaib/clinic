import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceCategories, services } from "@/data/services";
import type { Dictionary } from "@/messages/en";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { serviceIcons } from "@/components/ui/service-icons";

type ServicesSectionProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function ServicesSection({ locale, dictionary }: ServicesSectionProps) {
  const { services: copy, common } = dictionary;
  const homeHref = `/${locale}`;

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative scroll-mt-24 overflow-hidden bg-white py-24 sm:py-28 lg:scroll-mt-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute -start-32 top-30 size-[26rem] rounded-full bg-crystal-100/55 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 dot-grid opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            eyebrow={copy.eyebrow}
            title={copy.title}
            description={copy.description}
            headingId="services-heading"
          />
          <Reveal delay={0.16} className="hidden max-w-[16rem] lg:block">
            <div className="mb-2 border-s border-gold-300/60 ps-5">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-crystal-700">
                {copy.standardLabel}
              </p>
              <p className="mt-2 text-[0.78rem] leading-6 text-ink/58">
                {copy.note}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            const isFeatured = service.slug === "veneers-hollywood-smile";
            const category = serviceCategories[service.category];

            return (
              <Reveal
                key={service.slug}
                delay={Math.min(index * 0.05, 0.3)}
                className="h-full"
              >
                <Link
                  href={`${homeHref}/services/${service.slug}`}
                  className={cn(
                    "group relative flex h-full min-h-[14rem] flex-col overflow-hidden rounded-[1.65rem] border p-5 transition-all duration-500 ease-[var(--ease-luxe)] hover:-translate-y-1.5 sm:min-h-[20rem] sm:p-6",
                    isFeatured
                      ? "border-crystal-900 bg-ink text-white shadow-[0_28px_60px_-30px_rgba(10,43,44,0.65)] hover:shadow-[0_34px_72px_-30px_rgba(10,43,44,0.7)]"
                      : "border-ink/[0.07] bg-crystal-25/80 text-ink shadow-[0_16px_44px_-36px_rgba(9,45,46,0.28)] hover:border-crystal-300/70 hover:bg-white hover:shadow-[0_28px_64px_-38px_rgba(9,45,46,0.34)]",
                  )}
                >
                  {isFeatured ? (
                    <>
                      <div
                        className="pointer-events-none absolute -end-16 -top-16 size-48 rounded-full border border-white/[0.07]"
                        aria-hidden="true"
                      />
                      <div
                        className="pointer-events-none absolute -end-8 top-0 h-40 w-40 rounded-full bg-gold-300/[0.08] blur-2xl"
                        aria-hidden="true"
                      />
                    </>
                  ) : (
                    <div
                      className="pointer-events-none absolute -end-10 -top-10 size-36 rounded-full bg-crystal-100/0 blur-2xl transition-colors duration-500 group-hover:bg-crystal-100/80"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative flex items-start justify-between">
                    <span
                      className={cn(
                        "grid size-11 place-items-center rounded-[0.95rem] transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105",
                        isFeatured
                          ? "bg-white/[0.08] text-gold-300 ring-1 ring-white/10"
                          : "bg-white text-crystal-700 ring-1 ring-ink/[0.05] shadow-[0_6px_18px_-12px_rgba(9,45,46,0.3)]",
                      )}
                    >
                      <Icon className="size-5" strokeWidth={1.5} />
                    </span>
                    <span
                      className={cn(
                        "text-[0.62rem] font-semibold tracking-[0.12em]",
                        isFeatured ? "text-white/28" : "text-ink/22",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative mt-8 flex-1">
                    <span
                      className={cn(
                        "text-[0.57rem] font-bold uppercase tracking-[0.18em] rtl:tracking-normal",
                        isFeatured ? "text-gold-300/80" : "text-crystal-600/70",
                      )}
                    >
                      {category[locale]}
                    </span>
                    {isFeatured ? (
                      <span className="ms-2 rounded-full border border-gold-300/25 bg-gold-300/10 px-2 py-0.5 text-[0.48rem] font-bold uppercase tracking-[0.12em] text-gold-200 rtl:tracking-normal">
                        {copy.featuredLabel}
                      </span>
                    ) : null}
                    <h3
                      className={cn(
                        "mt-2.5 text-[1.17rem] font-semibold leading-[1.3] tracking-[-0.035em]",
                        isFeatured ? "text-white" : "text-ink",
                      )}
                    >
                      {service.title[locale]}
                    </h3>
                    <p
                      className={cn(
                        "mt-3 text-[0.82rem] leading-6",
                        isFeatured ? "text-white/70" : "text-ink/65",
                      )}
                    >
                      {service.short[locale]}
                    </p>
                  </div>

                  <div
                    className={cn(
                      "relative mt-6 flex items-center justify-between border-t pt-4",
                      isFeatured
                        ? "border-white/10"
                        : "border-ink/[0.06]",
                    )}
                  >
                    <span
                      className={cn(
                        "text-[0.7rem] font-semibold",
                        isFeatured ? "text-gold-200" : "text-crystal-700",
                      )}
                    >
                      {common.learnMore}
                    </span>
                    <span
                      className={cn(
                        "grid size-8 place-items-center rounded-full transition-all duration-300 group-hover:rotate-0",
                        isFeatured
                          ? "bg-white/[0.07] text-white"
                          : "bg-white text-ink/62 ring-1 ring-ink/[0.06] group-hover:bg-ink group-hover:text-white",
                      )}
                    >
                      <ArrowUpRight className="size-3.5 rtl-flip" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex items-center justify-center gap-4">
            <span className="hidden h-px w-16 bg-gradient-to-r from-transparent to-gold-300/70 sm:block" />
            <p className="text-center text-[0.7rem] font-medium leading-6 text-ink/65">
              {copy.alsoAvailable}
            </p>
            <span className="hidden h-px w-16 bg-gradient-to-l from-transparent to-gold-300/70 sm:block" />
          </div>
          <p className="mt-4 text-center text-[0.72rem] leading-6 text-ink/52 lg:hidden">
            {copy.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
