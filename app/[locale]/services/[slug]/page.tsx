import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  Clock3,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  getService,
  serviceCategories,
  services,
} from "@/data/services";
import type { Locale } from "@/lib/i18n";
import { isLocale, locales } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { interpolate, whatsappUrl } from "@/lib/whatsapp";
import { serviceIcons } from "@/components/ui/service-icons";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type ServicePageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    services.map((service) => ({ locale, slug: service.slug })),
  );
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) {
    return {};
  }
  const locale = rawLocale;
  const service = getService(slug);
  if (!service) {
    return {};
  }

  const dictionary = getDictionary(locale);
  const serviceTitle = service.title[locale];
  const description = interpolate(dictionary.meta.serviceDescription, {
    service: serviceTitle,
  });
  const title = interpolate(dictionary.servicePage.metaTitle, {
    service: serviceTitle,
  });
  const path = `/${locale}/services/${slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        en: `/en/services/${slug}`,
        ar: `/ar/services/${slug}`,
        "x-default": `/en/services/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_SA",
      images: [
        {
          url: service.image,
          alt: service.imageAlt[locale],
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [service.image],
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) {
    notFound();
  }
  const locale: Locale = rawLocale;
  const dictionary = getDictionary(locale);
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const copy = dictionary.servicePage;
  const common = dictionary.common;
  const Icon = serviceIcons[service.icon];
  const homeHref = `/${locale}`;
  const category = serviceCategories[service.category];
  const message = interpolate(copy.message, {
    service: service.title[locale],
  });

  const related = [
    ...services.filter(
      (item) =>
        item.category === service.category && item.slug !== service.slug,
    ),
    ...services.filter(
      (item) =>
        item.category !== service.category && item.slug !== service.slug,
    ),
  ].slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-[linear-gradient(150deg,#fbfefd_0%,#eff9f7_52%,#f9fcfb_100%)] pb-20 pt-8 sm:pb-24 sm:pt-10 lg:pb-28 lg:pt-12">
        <div
          className="pointer-events-none absolute inset-0 fine-grid opacity-45 [mask-image:radial-gradient(ellipse_at_70%_35%,black,transparent_66%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -end-20 top-20 size-[26rem] rounded-full bg-gold-200/20 blur-[100px]"
          aria-hidden="true"
        />
        <div className="container-shell relative">
          <nav aria-label={copy.breadcrumbLabel}>
            <ol className="flex flex-wrap items-center gap-1.5 text-[0.66rem] font-medium text-ink/40">
              <li>
                <Link
                  href={homeHref}
                  className="transition-colors hover:text-ink"
                >
                  {copy.home}
                </Link>
              </li>
              <ChevronRight className="size-3 rtl-flip" aria-hidden="true" />
              <li>
                <Link
                  href={`${homeHref}#services`}
                  className="transition-colors hover:text-ink"
                >
                  {copy.services}
                </Link>
              </li>
              <ChevronRight className="size-3 rtl-flip" aria-hidden="true" />
              <li aria-current="page" className="text-ink/65">
                {service.title[locale]}
              </li>
            </ol>
          </nav>

          <div className="mt-9 grid gap-12 lg:grid-cols-[1.03fr_0.97fr] lg:items-center lg:gap-16">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-crystal-900/[0.08] bg-white/70 px-3.5 py-2 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-crystal-700 shadow-soft backdrop-blur-md rtl:tracking-normal">
                <Sparkles className="size-3.5 text-gold-500" />
                {category[locale]}
                <span className="h-3 w-px bg-ink/10" />
                {service.tagline[locale]}
              </div>

              <h1 className="display-section mt-7 text-ink">
                {service.title[locale]}
              </h1>
              <p className="mt-5 max-w-xl text-[1.02rem] leading-8 text-ink/58">
                {service.short[locale]}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`${homeHref}#book`}
                  className={buttonStyles({
                    variant: "primary",
                    size: "lg",
                    className: "group",
                  })}
                >
                  <CalendarDays className="size-4" />
                  {copy.book}
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl-flip" />
                </Link>
                <a
                  href={whatsappUrl(message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({
                    variant: "secondary",
                    size: "lg",
                    className: "group",
                  })}
                >
                  <MessageCircle className="size-4 text-[#128c7e]" />
                  {copy.whatsapp}
                </a>
              </div>

              <p className="mt-5 flex max-w-md items-start gap-2 text-[0.66rem] leading-5 text-ink/33">
                <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-crystal-600" />
                {copy.note}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative mx-auto max-w-[31rem]">
                <div
                  className="absolute -inset-3 rounded-[2.3rem] border border-gold-300/30"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/4.45] overflow-hidden rounded-[2rem] bg-crystal-100 shadow-[0_40px_80px_-48px_rgba(9,45,46,0.45)] ring-1 ring-white/70">
                  <Image
                    src={service.image}
                    alt={service.imageAlt[locale]}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 480px"
                    className="object-cover"
                    style={{ objectPosition: service.imagePosition }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
                  <div className="absolute bottom-5 start-5 end-5">
                    <div className="glass-panel flex items-center gap-3 rounded-2xl p-3.5">
                      <span className="grid size-10 place-items-center rounded-xl bg-ink text-gold-300">
                        <Icon className="size-4.5" strokeWidth={1.5} />
                      </span>
                      <div>
                        <p className="text-[0.55rem] font-bold uppercase tracking-[0.14em] text-ink/35 rtl:tracking-normal">
                          {copy.duration}
                        </p>
                        <p className="mt-1 text-[0.74rem] font-semibold text-ink">
                          {service.duration[locale]}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <Reveal>
              <aside className="rounded-[1.6rem] lg:sticky lg:top-28 border border-ink/[0.07] bg-crystal-25/70 p-6 shadow-[0_25px_60px_-50px_rgba(9,45,46,0.3)]">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-crystal-700 rtl:tracking-normal">
                  {copy.atAGlance}
                </p>
                <dl className="mt-5 divide-y divide-ink/[0.06]">
                  <div className="flex items-start justify-between gap-4 py-3">
                    <dt className="flex items-center gap-2 text-[0.68rem] text-ink/38">
                      <Clock3 className="size-3.5" />
                      {copy.duration}
                    </dt>
                    <dd className="text-end text-[0.7rem] font-semibold text-ink/75">
                      {service.duration[locale]}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-3">
                    <dt className="flex items-center gap-2 text-[0.68rem] text-ink/38">
                      <Sparkles className="size-3.5" />
                      {copy.category}
                    </dt>
                    <dd className="text-end text-[0.7rem] font-semibold text-ink/75">
                      {category[locale]}
                    </dd>
                  </div>
                </dl>
                <div className="mt-4 rounded-xl bg-white/70 p-3.5">
                  <p className="text-[0.58rem] font-bold uppercase tracking-[0.14em] text-ink/30 rtl:tracking-normal">
                    {copy.idealFor}
                  </p>
                  <p className="mt-2 text-[0.72rem] leading-6 text-ink/55">
                    {service.bestFor[locale]}
                  </p>
                </div>
                <Link
                  href={`${homeHref}#book`}
                  className={buttonStyles({
                    variant: "primary",
                    size: "md",
                    className: "mt-5 w-full",
                  })}
                >
                  {common.bookAppointment}
                </Link>
              </aside>
            </Reveal>

            <div>
              <SectionHeading
                eyebrow={copy.overviewEyebrow}
                title={copy.overviewTitle}
              />
              <Reveal delay={0.08}>
                <p className="mt-7 max-w-2xl text-[0.95rem] leading-8 text-ink/55">
                  {service.overview[locale]}
                </p>
              </Reveal>

              <div className="mt-12">
                <Reveal>
                  <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-crystal-700 rtl:tracking-normal">
                    {copy.highlightsTitle}
                  </h3>
                </Reveal>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {service.highlights.map((highlight, index) => (
                    <Reveal
                      key={highlight.title.en}
                      delay={0.06 + index * 0.06}
                      className="h-full"
                    >
                      <article className="flex h-full flex-col rounded-[1.35rem] border border-ink/[0.06] bg-crystal-25/60 p-5">
                        <span className="text-[0.6rem] font-bold tracking-[0.12em] text-gold-600">
                          0{index + 1}
                        </span>
                        <h4 className="mt-5 text-[0.88rem] font-semibold text-ink">
                          {highlight.title[locale]}
                        </h4>
                        <p className="mt-2 text-[0.75rem] leading-6 text-ink/45">
                          {highlight.description[locale]}
                        </p>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-crystal-50/75 py-20 sm:py-24">
        <div
          className="pointer-events-none absolute inset-0 dot-grid opacity-25"
          aria-hidden="true"
        />
        <div className="container-shell relative">
          <SectionHeading
            eyebrow={copy.journeyEyebrow}
            title={copy.journeyTitle}
            description={copy.journeyDescription}
            align="center"
            className="mx-auto max-w-2xl"
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {copy.journeySteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.07} className="h-full">
                <article className="relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-ink/[0.06] bg-white/70 p-6 backdrop-blur-md">
                  <span
                    className="pointer-events-none absolute -end-2 -top-5 text-[5rem] font-semibold leading-none tracking-[-0.08em] text-crystal-100"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                  <span className="grid size-9 place-items-center rounded-full bg-crystal-100 text-[0.66rem] font-bold text-crystal-800">
                    0{index + 1}
                  </span>
                  <h3 className="relative mt-6 text-[0.95rem] font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="relative mt-2 text-[0.77rem] leading-6 text-ink/45">
                    {step.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="container-shell">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHeading
              eyebrow={copy.relatedEyebrow}
              title={copy.relatedTitle}
            />
            <Link
              href={`${homeHref}#services`}
              className="group mb-2 inline-flex items-center gap-2 text-[0.72rem] font-semibold text-crystal-700"
            >
              {copy.backToServices}
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl-flip" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {related.map((item, index) => {
              const RelatedIcon = serviceIcons[item.icon];
              return (
                <Reveal key={item.slug} delay={index * 0.06} className="h-full">
                  <Link
                    href={`${homeHref}/services/${item.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-ink/[0.07] bg-crystal-25/50 transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_25px_55px_-42px_rgba(9,45,46,0.35)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.imageAlt[locale]}
                        fill
                        sizes="(max-width: 640px) 90vw, 360px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        style={{ objectPosition: item.imagePosition }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/25 to-transparent" />
                      <span className="absolute start-4 top-4 grid size-8 place-items-center rounded-full bg-white/80 text-crystal-700 backdrop-blur-md">
                        <RelatedIcon className="size-3.5" strokeWidth={1.7} />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <span className="text-[0.56rem] font-bold uppercase tracking-[0.14em] text-crystal-600/70 rtl:tracking-normal">
                        {serviceCategories[item.category][locale]}
                      </span>
                      <h3 className="mt-2 text-[1rem] font-semibold tracking-[-0.025em] text-ink">
                        {item.title[locale]}
                      </h3>
                      <p className="mt-2 text-[0.74rem] leading-6 text-ink/45">
                        {item.short[locale]}
                      </p>
                      <span className="mt-auto flex items-center justify-between border-t border-ink/[0.05] pt-4 mt-5 text-[0.65rem] font-semibold text-crystal-700">
                        {common.learnMore}
                        <span className="grid size-7 place-items-center rounded-full bg-white text-ink/45 ring-1 ring-ink/[0.06] transition-colors group-hover:bg-ink group-hover:text-white">
                          <ArrowUpRight className="size-3 rtl-flip" />
                        </span>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white pb-20 sm:pb-24 lg:pb-28">
        <div className="container-shell">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-white sm:px-10 sm:py-14 lg:px-16">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 15% 20%, rgba(64,168,163,0.24), transparent 42%), radial-gradient(ellipse at 92% 90%, rgba(194,152,80,0.17), transparent 42%)",
                }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -end-16 -top-20 size-64 rounded-full border border-white/[0.06]"
                aria-hidden="true"
              />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <span className="eyebrow text-gold-300">
                    <Sparkles className="size-3.5" />
                    {copy.ctaEyebrow}
                  </span>
                  <h2 className="mt-5 max-w-2xl text-[2rem] font-semibold leading-[1.1] tracking-[-0.045em] text-white sm:text-[2.6rem]">
                    {copy.ctaTitle}
                  </h2>
                  <p className="mt-4 max-w-xl text-[0.86rem] leading-7 text-white/45">
                    {copy.ctaDescription}
                  </p>
                </div>
                <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                  <Link
                    href={`${homeHref}#book`}
                    className={buttonStyles({
                      variant: "gold",
                      size: "md",
                      className: "group",
                    })}
                  >
                    <CalendarDays className="size-4" />
                    {copy.book}
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl-flip" />
                  </Link>
                  <a
                    href={whatsappUrl(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles({
                      variant: "dark-outline",
                      size: "md",
                    })}
                  >
                    <MessageCircle className="size-4" />
                    {copy.whatsapp}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
