import {
  Accessibility,
  ArrowUpRight,
  Car,
  CreditCard,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { directionsUrl, site } from "@/data/site";
import type { Dictionary } from "@/messages/en";
import type { Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { LiveHours } from "@/components/contact/LiveHours";
import { MapPreview } from "@/components/contact/MapPreview";
import { buttonStyles } from "@/components/ui/Button";

const amenityIcons = [Accessibility, Car, CreditCard];

type ContactSectionProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function ContactSection({ locale, dictionary }: ContactSectionProps) {
  const { contact, common } = dictionary;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 overflow-hidden bg-crystal-50/70 py-24 sm:py-28 lg:scroll-mt-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute -start-32 top-20 size-[28rem] rounded-full bg-crystal-200/30 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -end-24 bottom-0 size-80 rounded-full bg-gold-200/20 blur-[100px]"
        aria-hidden="true"
      />

      <div className="container-shell relative">
        <SectionHeading
          eyebrow={contact.eyebrow}
          title={contact.title}
          description={contact.description}
          headingId="contact-heading"
        />

        <div className="mt-12 grid gap-5 sm:mt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
          <div className="space-y-4">
            <Reveal>
              <div className="glass-panel rounded-[1.55rem] p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-crystal-50 text-crystal-700 ring-1 ring-crystal-900/[0.04]">
                    <MapPin className="size-4.5" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink/50 rtl:tracking-normal">
                      {contact.addressLabel}
                    </p>
                    <address className="mt-2 text-[0.82rem] font-medium not-italic leading-6 text-ink/70">
                      {site.address.lines[locale].map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-3 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold text-crystal-700 transition-colors hover:text-crystal-900"
                    >
                      <Navigation className="size-3" />
                      {common.getDirections}
                      <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl-flip" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="glass-panel grid gap-3 rounded-[1.55rem] p-5 sm:grid-cols-2 sm:p-6">
                <a
                  href={site.phoneHref}
                  className="group flex items-center gap-3 rounded-xl border border-ink/[0.06] bg-white/65 p-3.5 transition-colors hover:border-crystal-200 hover:bg-white"
                >
                  <span className="grid size-9 place-items-center rounded-full bg-crystal-100 text-crystal-700">
                    <Phone className="size-4" strokeWidth={1.7} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-ink/45 rtl:tracking-normal">
                      {contact.phoneLabel}
                    </span>
                    <span
                      dir="ltr"
                      className="mt-1 block truncate text-[0.74rem] font-semibold text-ink/75"
                    >
                      {site.phone}
                    </span>
                  </span>
                </a>
                <a
                  href={whatsappUrl(dictionary.whatsapp.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-ink/[0.06] bg-white/65 p-3.5 transition-colors hover:border-[#128c7e]/30 hover:bg-white"
                >
                  <span className="grid size-9 place-items-center rounded-full bg-[#128c7e]/10 text-[#128c7e]">
                    <MessageCircle className="size-4" strokeWidth={1.7} />
                  </span>
                  <span>
                    <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-ink/45 rtl:tracking-normal">
                      {common.whatsapp}
                    </span>
                    <span className="mt-1 block text-[0.74rem] font-semibold text-ink/75">
                      {common.whatsappUs}
                    </span>
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <LiveHours locale={locale} dictionary={dictionary} />
            </Reveal>

            <Reveal delay={0.14}>
              <div className="rounded-[1.55rem] border border-ink/[0.06] bg-white/50 p-5">
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink/46 rtl:tracking-normal">
                  {contact.amenitiesLabel}
                </p>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
                  {site.amenities[locale].map((amenity, index) => {
                    const Icon = amenityIcons[index] ?? Accessibility;
                    return (
                      <li
                        key={amenity}
                        className="flex items-start gap-2 text-[0.66rem] leading-5 text-ink/65"
                      >
                        <Icon className="mt-0.5 size-3.5 shrink-0 text-crystal-600" />
                        {amenity}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="h-full">
            <div className="relative h-full min-h-[30rem] overflow-hidden rounded-[1.9rem] border border-white/80 bg-crystal-100 shadow-[0_30px_70px_-46px_rgba(9,45,46,0.4)]">
              <MapPreview
                dictionary={dictionary}
                className="absolute inset-0 min-h-0"
              />
              <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
                <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-[1.3rem] p-4 sm:p-5">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-ink text-gold-300">
                      <MapPin className="size-4.5" strokeWidth={1.6} />
                    </span>
                    <div>
                      <p className="text-[0.76rem] font-semibold text-ink">
                        {contact.mapCardTitle}
                      </p>
                      <p className="mt-0.5 text-[0.63rem] text-ink/55">
                        {contact.mapCardSub} · {contact.mapNote}
                      </p>
                    </div>
                  </div>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonStyles({
                      variant: "primary",
                      size: "sm",
                      className: "group",
                    })}
                  >
                    <Navigation className="size-3.5" />
                    {contact.directions}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.06}>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-full border border-ink/[0.05] bg-white/45 px-5 py-3 text-[0.64rem] text-ink/52">
            <span className="inline-flex items-center gap-1.5">
              <Car className="size-3.5 text-crystal-600" />
              {contact.mapNote}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CreditCard className="size-3.5 text-crystal-600" />
              {contact.payments}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Accessibility className="size-3.5 text-crystal-600" />
              {site.amenities[locale][0]}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
