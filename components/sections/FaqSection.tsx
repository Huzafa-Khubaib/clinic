"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus, Sparkles, MessageCircle, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Dictionary } from "@/messages/en";
import { whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { buttonStyles } from "@/components/ui/Button";

type FaqSectionProps = {
  dictionary: Dictionary;
};

export function FaqSection({ dictionary }: FaqSectionProps) {
  const { faq } = dictionary;
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-24 overflow-hidden bg-white py-24 sm:py-28 lg:scroll-mt-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute -end-32 top-40 size-80 rounded-full bg-crystal-100/60 blur-[100px]"
        aria-hidden="true"
      />
      <div className="container-shell relative">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow={faq.eyebrow}
              title={faq.title}
              description={faq.description}
              headingId="faq-heading"
            />

            <Reveal delay={0.12}>
              <div className="relative mt-9 overflow-hidden rounded-[1.6rem] bg-ink p-6 text-white sm:p-7">
                <div
                  className="pointer-events-none absolute -end-10 -top-14 size-40 rounded-full border border-white/[0.07]"
                  aria-hidden="true"
                />
                <span className="grid size-10 place-items-center rounded-full bg-white/[0.07] text-gold-300 ring-1 ring-white/[0.08]">
                  <MessageCircle className="size-4" strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 text-[1.1rem] font-semibold text-white">
                  {faq.contactPrompt}
                </h3>
                <p className="mt-2 max-w-xs text-[0.77rem] leading-6 text-white/60">
                  {faq.contactText}
                </p>
                <a
                  href={whatsappUrl(dictionary.whatsapp.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({
                    variant: "gold",
                    size: "sm",
                    className: "mt-5 group",
                  })}
                >
                  <Sparkles className="size-3.5 text-gold-300" />
                  {faq.contactCta}
                  <ArrowUpRight className="size-3.5 text-white/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl-flip" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="space-y-2.5">
            {faq.items.map((item, index) => {
              const isOpen = openIndex === index;
              const buttonId = `faq-button-${index}`;
              const panelId = `faq-panel-${index}`;

              return (
                <Reveal key={item.question} delay={Math.min(index * 0.035, 0.2)}>
                  <div
                    className={cn(
                      "overflow-hidden rounded-[1.25rem] border transition-all duration-300",
                      isOpen
                        ? "border-crystal-200 bg-crystal-25 shadow-[0_20px_50px_-40px_rgba(9,45,46,0.28)]"
                        : "border-ink/[0.07] bg-white hover:border-ink/[0.12]",
                    )}
                  >
                    <h3>
                      <button
                        type="button"
                        id={buttonId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenIndex(isOpen ? null : index)
                        }
                        className="flex w-full items-center justify-between gap-5 px-5 py-4.5 text-start sm:px-6 sm:py-5"
                      >
                        <span className="flex items-baseline gap-4">
                          <span
                            className={cn(
                              "hidden text-[0.56rem] font-bold tracking-[0.12em] sm:inline",
                              isOpen ? "text-gold-600" : "text-ink/20",
                            )}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={cn(
                              "text-[0.88rem] font-semibold leading-6 transition-colors sm:text-[0.94rem]",
                              isOpen ? "text-ink" : "text-ink/72",
                            )}
                          >
                            {item.question}
                          </span>
                        </span>
                        <span
                          className={cn(
                            "grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                            isOpen
                              ? "border-ink bg-ink text-white"
                              : "border-ink/[0.08] bg-crystal-25 text-ink/58",
                          )}
                        >
                          {isOpen ? (
                            <Minus className="size-3.5" strokeWidth={1.8} />
                          ) : (
                            <Plus className="size-3.5" strokeWidth={1.8} />
                          )}
                        </span>
                      </button>
                    </h3>
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={
                            prefersReducedMotion
                              ? false
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.32,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-ink/[0.05] px-5 pb-5 pt-4 sm:px-6 sm:pb-6 sm:ps-[3.65rem]">
                            <p className="max-w-2xl text-[0.8rem] leading-7 text-ink/65">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
