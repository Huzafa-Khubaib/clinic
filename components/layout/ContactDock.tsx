"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import type { Dictionary } from "@/messages/en";
import type { Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppGlyph } from "@/components/ui/WhatsAppGlyph";

type ContactDockProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function ContactDock({ locale, dictionary }: ContactDockProps) {
  const prefersReducedMotion = useReducedMotion();
  const whatsappHref = whatsappUrl(dictionary.whatsapp.defaultMessage);
  const homeHref = `/${locale}`;

  return (
    <>
      <motion.a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={dictionary.common.whatsappUs}
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="group fixed bottom-7 end-7 z-40 hidden items-center gap-3 md:inline-flex"
      >
        <span className="pointer-events-none hidden translate-x-2 items-center rounded-full border border-ink/[0.06] bg-white px-3.5 py-2 text-[0.7rem] font-semibold text-ink opacity-0 shadow-soft transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:inline-flex rtl:translate-x-0 rtl:-translate-x-2 rtl:group-hover:translate-x-0">
          {dictionary.common.whatsappUs}
        </span>
        <span className="relative grid size-13 place-items-center rounded-full bg-[#128c7e] text-white shadow-[0_20px_42px_-16px_rgba(18,140,126,0.7)] ring-4 ring-white/70 transition-transform duration-300 group-hover:-translate-y-1 md:size-14">
          <span className="absolute inset-0 animate-pulse-ring rounded-full border border-[#128c7e]/50" />
          <WhatsAppGlyph className="relative size-6 md:size-6.5" />
        </span>
      </motion.a>

      <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-ink/[0.07] bg-white/92 px-3 pt-2.5 shadow-[0_-16px_44px_-28px_rgba(9,45,46,0.4)] backdrop-blur-2xl md:hidden">
        <nav
          aria-label={dictionary.nav.contact}
          className="mx-auto grid max-w-md grid-cols-[0.9fr_0.9fr_1.2fr] gap-2"
        >
          <a
            href={site.phoneHref}
            className="flex h-12 flex-col items-center justify-center gap-1 rounded-2xl text-[0.64rem] font-semibold text-ink/65 transition-colors hover:bg-crystal-50"
          >
            <Phone className="size-4 text-crystal-700" strokeWidth={1.8} />
            {dictionary.common.call}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 flex-col items-center justify-center gap-1 rounded-2xl text-[0.64rem] font-semibold text-ink/65 transition-colors hover:bg-crystal-50"
          >
            <MessageCircle className="size-4 text-[#128c7e]" strokeWidth={1.8} />
            {dictionary.common.whatsapp}
          </a>
          <Link
            href={`${homeHref}#book`}
            className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-ink text-[0.72rem] font-semibold text-white shadow-[0_12px_24px_-14px_rgba(10,43,44,0.8)]"
          >
            <CalendarDays className="size-4" strokeWidth={1.8} />
            {dictionary.common.bookNow}
          </Link>
        </nav>
      </div>
    </>
  );
}
