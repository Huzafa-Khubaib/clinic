import { cn } from "@/lib/cn";

function Star({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M10 1.6l2.46 4.98 5.5.8-3.98 3.88.94 5.47L10 14.14l-4.92 2.59.94-5.47L2.04 7.38l5.5-.8L10 1.6Z" />
    </svg>
  );
}

type StarRatingProps = {
  rating: number;
  label: string;
  className?: string;
  starClassName?: string;
  tone?: "light" | "dark";
};

export function StarRating({
  rating,
  label,
  className,
  starClassName,
  tone = "dark",
}: StarRatingProps) {
  const percent = Math.max(0, Math.min(100, (rating / 5) * 100));

  return (
    <span
      className={cn("relative inline-flex w-max", className)}
      role="img"
      aria-label={label}
    >
      <span
        className={cn(
          "flex gap-0.5",
          tone === "light" ? "text-white/18" : "text-ink/12",
        )}
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className={cn("size-3.5", starClassName)} />
        ))}
      </span>
      <span
        className="absolute inset-y-0 start-0 overflow-hidden"
        style={{ width: `${percent}%` }}
        aria-hidden="true"
      >
        <span className="flex w-max gap-0.5 text-gold-400">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className={cn("size-3.5", starClassName)} />
          ))}
        </span>
      </span>
    </span>
  );
}
