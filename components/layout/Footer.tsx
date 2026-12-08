import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { site } from "@/data/site";
import { services } from "@/data/services";
import type { Dictionary } from "@/messages/en";
import type { Locale } from "@/lib/i18n";
import { interpolate } from "@/lib/whatsapp";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { StarRating } from "@/components/ui/StarRating";

type FooterProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function Footer({ locale, dictionary }: FooterProps) {
  const { footer, nav, common, reviews } = dictionary;
  const homeHref = `/${locale}`;
  const year = new Date().getFullYear();

  const exploreLinks = [
    { label: nav.services, href: `${homeHref}#services` },
    { label: nav.why, href: `${homeHref}#why-crystal` },
    { label: nav.team, href: `${homeHref}#team` },
    { label: nav.reviews, href: `${homeHref}#reviews` },
    { label: nav.contact, href: `${homeHref}#contact` },
  ];

  return (
    <footer className="relative overflow-hidden bg-ink pb-28 text-white md:pb-0">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at 15% 0%, rgba(64,168,163,0.18), transparent 44%), radial-gradient(ellipse at 90% 100%, rgba(194,152,80,0.12), transparent 45%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -end-24 top-4 size-80 rounded-full border border-white/[0.04]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -end-10 top-20 size-52 rounded-full border border-gold-300/[0.08]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <div className="grid gap-12 border-b border-white/[0.09] py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-5">
            <Logo
              href={homeHref}
              label={dictionary.brand.name}
              subline={dictionary.brand.logoSubline}
              tone="light"
            />
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
              {footer.tagline}
            </p>

            <div className="mt-7 inline-flex items-center gap-3 rounded-2xl border border-white/[0.09] bg-white/[0.04] px-4 py-3">
              <span className="text-2xl font-semibold tracking-[-0.04em] text-white">
                {site.rating.toFixed(1)}
              </span>
              <span className="h-8 w-px bg-white/10" aria-hidden="true" />
              <span className="flex flex-col gap-1">
                <StarRating
                  rating={site.rating}
                  label={`${site.rating} ${reviews.ratingOf}`}
                  tone="light"
                />
                <span className="text-[0.66rem] font-medium text-white/60">
                  {site.reviewCount} {reviews.googleLabel}
                </span>
              </span>
            </div>

            <div className="mt-7 flex items-center gap-2">
              {site.social.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  aria-label={interpolate(footer.socialAria, {
                    platform: item.label,
                  })}
                  className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/65 transition-all hover:border-gold-300/40 hover:bg-white/[0.08] hover:text-gold-200"
                >
                  <SocialIcon name={item.key} className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-gold-300/80">
              {footer.explore}
            </h3>
            <ul className="mt-5 space-y-3.5">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-[0.84rem] text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3 opacity-0 transition-all group-hover:opacity-100 rtl-flip" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-gold-300/80">
              {footer.servicesTitle}
            </h3>
            <ul className="mt-5 space-y-3.5">
              {services.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`${homeHref}/services/${service.slug}`}
                    className="text-[0.84rem] text-white/70 transition-colors hover:text-white"
                  >
                    {service.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-gold-300/80">
              {footer.contactTitle}
            </h3>
            <ul className="mt-5 space-y-4 text-[0.84rem] leading-6 text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-3.5 shrink-0 text-gold-300/80" />
                <span>{site.address.full[locale]}</span>
              </li>
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <Phone className="size-3.5 shrink-0 text-gold-300/80" />
                  <span dir="ltr">{site.phone}</span>
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-3.5 shrink-0 text-gold-300/80" />
                <span>
                  {footer.weekdays}: {footer.weekdaysHours}
                  <br />
                  {footer.thursday}: {footer.thursdayHours}
                  <br />
                  {footer.friday}: {footer.fridayHours}
                </span>
              </li>
            </ul>
            <Link
              href={`${homeHref}#book`}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-4 py-2.5 text-xs font-semibold text-white ring-1 ring-white/10 transition-colors hover:bg-white/[0.12]"
            >
              <Sparkles className="size-3.5 text-gold-300" />
              {common.bookAppointment}
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-5 py-7 text-[0.68rem] leading-6 text-white/48 md:flex-row md:items-center md:justify-between">
          <p>{interpolate(footer.copyright, { year })}</p>
          <div className="flex flex-col gap-2 md:items-end">
            <p>{footer.conceptNote}</p>
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-gold-300/15 bg-gold-300/[0.05] px-3 py-1.5 font-medium tracking-[0.02em] text-gold-200/75 md:self-auto">
              <span className="size-1 rounded-full bg-gold-300/80" />
              {interpolate(footer.designBy, { name: site.designBy })}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
