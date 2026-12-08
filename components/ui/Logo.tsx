import Link from "next/link";
import { cn } from "@/lib/cn";

type LogoProps = {
  href: string;
  label: string;
  subline: string;
  tone?: "dark" | "light";
  className?: string;
  compact?: boolean;
};

export function CrystalMark({
  className,
  accent = true,
}: {
  className?: string;
  accent?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 46 52"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M23 2.4 42.7 13.9l-4.4 28L23 49.6 7.7 41.9l-4.4-28L23 2.4Z"
        fill="currentColor"
        fillOpacity="0.07"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M23 2.4 42.7 13.9 23 26.4 3.3 13.9 23 2.4Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
      <path
        d="M3.3 13.9 23 26.4v23.2L7.7 41.9 3.3 13.9Z"
        fill="currentColor"
        fillOpacity="0.3"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path
        d="M42.7 13.9 38.3 41.9 23 49.6V26.4l19.7-12.5Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path
        d="m23 26.4 15.3 15.5L23 49.6l-15.3-7.7L23 26.4Z"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      {accent ? (
        <path
          d="M23 12.3c.55 5.25 2.55 7.25 7.8 7.8-5.25.55-7.25 2.55-7.8 7.8-.55-5.25-2.55-7.25-7.8-7.8 5.25-.55 7.25-2.55 7.8-7.8Z"
          fill="var(--color-gold-400)"
        />
      ) : null}
    </svg>
  );
}

export function Logo({
  href,
  label,
  subline,
  tone = "dark",
  className,
  compact = false,
}: LogoProps) {
  const isLight = tone === "light";

  return (
    <Link
      href={href}
      aria-label={label}
      className={cn(
        "group inline-flex items-center gap-3 focus-visible:outline-offset-4",
        isLight ? "text-white" : "text-ink",
        className,
      )}
    >
      <span
        className={cn(
          "relative grid shrink-0 place-items-center rounded-[0.9rem] transition-transform duration-500 group-hover:-translate-y-0.5",
          compact ? "size-10" : "size-11",
          isLight
            ? "bg-white/[0.06] ring-1 ring-white/10"
            : "bg-crystal-50 ring-1 ring-crystal-900/[0.06]",
        )}
      >
        <CrystalMark className={compact ? "h-7 w-auto" : "h-8 w-auto"} />
      </span>
      <span className="flex min-w-0 flex-col">
        <span
          className={cn(
            "font-semibold leading-none tracking-[0.26em]",
            compact ? "text-[0.82rem]" : "text-[0.94rem]",
          )}
        >
          CRYSTAL
        </span>
        <span
          className={cn(
            "mt-1 font-medium leading-none tracking-[0.19em] opacity-60",
            compact ? "text-[0.46rem]" : "text-[0.52rem]",
            "rtl:tracking-normal",
          )}
        >
          {subline}
        </span>
      </span>
    </Link>
  );
}
