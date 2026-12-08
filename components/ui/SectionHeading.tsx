import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "dark" | "light";
  align?: "start" | "center";
  className?: string;
  titleClassName?: string;
  headingId?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "start",
  className,
  titleClassName,
  headingId,
}: SectionHeadingProps) {
  const isLight = tone === "light";
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col",
        isCentered ? "items-center text-center" : "items-start",
        className,
      )}
    >
      <Reveal>
        <span
          className={cn(
            "eyebrow",
            isLight ? "text-gold-300" : "text-crystal-700",
          )}
        >
          <Sparkles
            className={cn(
              "size-3.5",
              isLight ? "text-gold-300" : "text-gold-500",
            )}
            strokeWidth={1.8}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.07}>
        <h2
          id={headingId}
          className={cn(
            "display-section mt-5 max-w-3xl",
            isLight ? "text-white" : "text-ink",
            titleClassName,
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.13}>
          <p
            className={cn(
              "mt-6 max-w-2xl text-[0.98rem] leading-7 sm:text-base sm:leading-8",
              isLight ? "text-white/70" : "text-ink/65",
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
