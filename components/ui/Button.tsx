import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "gold"
  | "ghost"
  | "white"
  | "dark-outline";

export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-white shadow-[0_16px_34px_-18px_rgba(10,43,44,0.7)] hover:bg-crystal-800 hover:-translate-y-0.5 hover:shadow-[0_22px_42px_-18px_rgba(10,43,44,0.55)]",
  secondary:
    "border border-ink/10 bg-white/55 text-ink backdrop-blur-md hover:-translate-y-0.5 hover:border-crystal-500/35 hover:bg-white",
  gold:
    "bg-gold-300 text-ink shadow-[0_16px_34px_-18px_rgba(194,152,80,0.7)] hover:-translate-y-0.5 hover:bg-gold-200",
  ghost: "text-ink hover:bg-crystal-100/80",
  white:
    "bg-white text-ink shadow-soft hover:-translate-y-0.5 hover:bg-crystal-50",
  "dark-outline":
    "border border-white/20 bg-white/[0.06] text-white backdrop-blur-md hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.11]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-[0.8rem]",
  md: "min-h-12 px-5.5 text-[0.86rem]",
  lg: "min-h-14 px-7 text-[0.92rem]",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-all duration-300 ease-[var(--ease-luxe)] disabled:pointer-events-none disabled:opacity-45",
    variants[variant],
    sizes[size],
    className,
  );
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  external?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  target,
  rel,
  ...props
}: ButtonLinkProps) {
  const classes = buttonStyles({ variant, size, className });
  const isExternal =
    external ?? /^(https?:|tel:|mailto:)/.test(href);

  if (isExternal) {
    return (
      <a
        href={href}
        className={classes}
        target={target ?? (href.startsWith("http") ? "_blank" : undefined)}
        rel={rel ?? (href.startsWith("http") ? "noopener noreferrer" : undefined)}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
