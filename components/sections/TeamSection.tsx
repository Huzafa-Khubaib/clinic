import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { team } from "@/data/team";
import type { Dictionary } from "@/messages/en";
import type { Locale } from "@/lib/i18n";
import { interpolate } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { buttonStyles } from "@/components/ui/Button";

type TeamSectionProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function TeamSection({ locale, dictionary }: TeamSectionProps) {
  const { team: copy } = dictionary;
  const homeHref = `/${locale}`;

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="relative scroll-mt-24 overflow-hidden bg-white py-24 sm:py-28 lg:scroll-mt-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute -start-20 top-40 size-72 rounded-full bg-crystal-100/70 blur-[90px]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            eyebrow={copy.eyebrow}
            title={copy.title}
            description={copy.description}
            headingId="team-heading"
          />
          <Reveal delay={0.14}>
            <Link
              href={`${homeHref}#book`}
              className={buttonStyles({
                variant: "secondary",
                size: "md",
                className: "hidden lg:inline-flex",
              })}
            >
              {copy.cta}
              <ArrowUpRight className="size-3.5 rtl-flip" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <p className="mt-6 flex max-w-2xl items-start gap-2 text-[0.67rem] leading-5 text-ink/50">
            <Info className="mt-0.5 size-3 shrink-0 text-gold-500" />
            {copy.note}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {team.map((member, index) => (
            <Reveal
              key={member.id}
              delay={index * 0.07}
              className="h-full"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.8rem] border border-ink/[0.07] bg-crystal-25/60 shadow-[0_18px_50px_-40px_rgba(9,45,46,0.28)] transition-all duration-500 hover:-translate-y-1.5 hover:border-crystal-300/60 hover:bg-white hover:shadow-[0_30px_60px_-42px_rgba(9,45,46,0.32)]">
                <div className="relative aspect-[4/4.55] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={interpolate(copy.doctorAlt, {
                      name: member.name[locale],
                      role: member.role[locale],
                    })}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-[1.035]"
                    style={{ objectPosition: member.imagePosition }}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/68 via-ink/5 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute start-4 top-4 rounded-full border border-white/30 bg-white/20 px-2.5 py-1 text-[0.51rem] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-md rtl:tracking-normal">
                    {copy.sampleLabel}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-gold-200/90 rtl:tracking-normal">
                      {member.role[locale]}
                    </p>
                    <h3 className="mt-2 text-[1.25rem] font-semibold tracking-[-0.035em] text-white">
                      {member.name[locale]}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-[0.79rem] leading-6 text-ink/65">
                    {member.focus[locale]}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {member.tags[locale].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-ink/[0.06] bg-white px-2.5 py-1 text-[0.58rem] font-medium text-ink/65"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex justify-center lg:hidden">
          <Link
            href={`${homeHref}#book`}
            className={buttonStyles({ variant: "secondary", size: "md" })}
          >
            {copy.cta}
            <ArrowUpRight className="size-3.5 rtl-flip" />
          </Link>
        </div>
      </div>
    </section>
  );
}
