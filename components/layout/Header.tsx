"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  Globe2,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import type { Dictionary } from "@/messages/en";
import type { Locale } from "@/lib/i18n";
import { otherLocale, swapLocaleInPath } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { Logo } from "@/components/ui/Logo";
import { buttonStyles } from "@/components/ui/Button";

type HeaderProps = {
  locale: Locale;
  nav: Dictionary["nav"];
  common: Dictionary["common"];
  brand: Dictionary["brand"];
  topbar: Dictionary["topbar"];
  whatsappMessage: string;
};

export function Header({
  locale,
  nav,
  common,
  brand,
  topbar,
  whatsappMessage,
}: HeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const nextLocale = otherLocale(locale);
  const languageHref = swapLocaleInPath(pathname, nextLocale);
  const homeHref = `/${locale}`;

  const links = [
    { label: nav.services, href: `${homeHref}#services` },
    { label: nav.why, href: `${homeHref}#why-crystal` },
    { label: nav.results, href: `${homeHref}#results` },
    { label: nav.team, href: `${homeHref}#team` },
    { label: nav.reviews, href: `${homeHref}#reviews` },
    { label: nav.contact, href: `${homeHref}#contact` },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const getFocusable = () => {
      const panel = menuPanelRef.current;
      if (!panel) {
        return [];
      }
      return Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
    };

    const focusTimer = window.setTimeout(() => {
      getFocusable()[0]?.focus({ preventScroll: true });
    }, 80);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusable = getFocusable();
      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (!menuPanelRef.current?.contains(active)) {
        event.preventDefault();
        first.focus();
        return;
      }

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  const languageLabel =
    nextLocale === "ar" ? "العربية" : "English";
  const languageAria =
    nextLocale === "ar" ? common.switchToArabic : common.switchToEnglish;

  return (
    <>
      <div className="hidden bg-ink text-white/68 md:block">
        <div className="container-shell flex h-9 items-center justify-between text-[0.68rem] font-medium tracking-[0.03em]">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3 text-gold-300" strokeWidth={1.7} />
              {topbar.location}
            </span>
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <Clock className="size-3 text-gold-300" strokeWidth={1.7} />
              {topbar.hours}
            </span>
          </div>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            aria-label={topbar.callLabel}
          >
            <Phone className="size-3 text-gold-300" strokeWidth={1.7} />
            <span dir="ltr">{site.phone}</span>
          </a>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-500",
          isScrolled
            ? "border-b border-ink/[0.06] bg-white/88 shadow-[0_12px_40px_-30px_rgba(9,45,46,0.35)] backdrop-blur-2xl"
            : "border-b border-transparent bg-white/70 backdrop-blur-xl",
        )}
      >
        <div className="container-shell flex h-[4.6rem] items-center justify-between gap-6 lg:h-[5.2rem]">
          <Logo
            href={homeHref}
            label={brand.name}
            subline={brand.logoSubline}
            compact
          />

          <nav
            aria-label={nav.primary}
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group relative py-2 text-[0.78rem] font-semibold text-ink/64 transition-colors hover:text-ink"
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-center scale-x-0 bg-gold-400 transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href={languageHref}
              aria-label={languageAria}
              className="hidden h-10 items-center gap-2 rounded-full border border-ink/[0.08] bg-white/60 px-3.5 text-[0.72rem] font-bold text-ink/72 transition-all hover:border-crystal-400/40 hover:bg-white hover:text-ink sm:inline-flex"
            >
              <Globe2 className="size-3.5 text-crystal-600" strokeWidth={1.8} />
              {languageLabel}
            </Link>

            <Link
              href={`${homeHref}#book`}
              className={buttonStyles({
                variant: "primary",
                size: "sm",
                className: "hidden sm:inline-flex",
              })}
            >
              <CalendarDays className="size-3.5" strokeWidth={1.8} />
              {nav.bookAppointment}
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? common.closeMenu : common.openMenu}
              className="inline-flex size-10 items-center justify-center rounded-full border border-ink/[0.08] bg-white/70 text-ink transition-colors hover:bg-crystal-50 lg:hidden"
            >
              {menuOpen ? (
                <X className="size-4.5" strokeWidth={1.8} />
              ) : (
                <Menu className="size-4.5" strokeWidth={1.8} />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            ref={menuPanelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={common.openMenu}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[45] overflow-y-auto bg-crystal-25/97 px-5 pb-8 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto flex min-h-full max-w-lg flex-col">
              <nav aria-label={nav.primary} className="flex flex-col">
                {links.map((link, index) => (
                  <motion.div
                    key={link.label}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 14 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.04 + index * 0.045,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between border-b border-ink/[0.07] py-4 text-[1.45rem] font-medium tracking-[-0.03em] text-ink"
                    >
                      <span>{link.label}</span>
                      <span className="flex items-center gap-3 text-[0.65rem] font-semibold tracking-[0.16em] text-ink/45">
                        0{index + 1}
                        <ArrowUpRight className="size-4 text-crystal-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <Link
                  href={`${homeHref}#book`}
                  onClick={() => setMenuOpen(false)}
                  className={buttonStyles({
                    variant: "primary",
                    size: "md",
                    className: "col-span-2",
                  })}
                >
                  <CalendarDays className="size-4" strokeWidth={1.8} />
                  {nav.bookAppointment}
                </Link>
                <a
                  href={site.phoneHref}
                  className={buttonStyles({
                    variant: "secondary",
                    size: "md",
                  })}
                >
                  <Phone className="size-4" strokeWidth={1.8} />
                  {common.callNow}
                </a>
                <a
                  href={whatsappUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({
                    variant: "secondary",
                    size: "md",
                  })}
                >
                  <MessageCircle className="size-4" strokeWidth={1.8} />
                  {common.whatsapp}
                </a>
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-ink/[0.06] bg-white/60 p-4">
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink/55">
                    {common.languageToggleLabel}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {locale === "en" ? "English" : "العربية"}
                  </p>
                </div>
                <Link
                  href={languageHref}
                  onClick={() => setMenuOpen(false)}
                  aria-label={languageAria}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/10 bg-white px-4 text-xs font-bold text-ink"
                >
                  <Globe2 className="size-3.5 text-crystal-600" strokeWidth={1.8} />
                  {languageLabel}
                </Link>
              </div>

              <div className="mt-auto pt-8">
                <p className="flex items-center gap-2 text-xs leading-6 text-ink/62">
                  <MapPin className="size-3.5 shrink-0 text-gold-500" />
                  {site.address.short[locale]}
                </p>
                <p className="mt-1 flex items-center gap-2 text-xs leading-6 text-ink/62">
                  <Clock className="size-3.5 shrink-0 text-gold-500" />
                  {topbar.hours}
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
