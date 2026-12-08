"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { Dictionary } from "@/messages/en";

type BeforeAfterSliderProps = {
  copy: Dictionary["transformation"];
};

export function BeforeAfterSlider({ copy }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);

  return (
    <div
      className="relative rounded-[1.8rem] focus-within:ring-2 focus-within:ring-crystal-600 focus-within:ring-offset-4 focus-within:ring-offset-crystal-50"
      dir="ltr"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.8rem] bg-crystal-100 shadow-[0_30px_70px_-42px_rgba(9,45,46,0.42)] ring-1 ring-white/80 sm:aspect-[1.32]">
        <Image
          src="/images/hero-smile.jpg"
          alt={copy.imageAlt}
          fill
          sizes="(max-width: 1024px) 92vw, 720px"
          className="object-cover object-[50%_27%]"
          style={{
            filter:
              "saturate(1.08) contrast(1.02) brightness(1.03) sepia(0.01)",
          }}
        />

        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          aria-hidden="true"
        >
          <Image
            src="/images/hero-smile.jpg"
            alt=""
            fill
            sizes="(max-width: 1024px) 92vw, 720px"
            className="object-cover object-[50%_27%]"
            style={{
              filter:
                "sepia(0.14) saturate(0.72) brightness(0.9) contrast(0.96)",
            }}
          />
          <div className="absolute inset-0 bg-ink/[0.035]" />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-ink/[0.02]" />

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-5">
          <span className="rounded-full border border-white/30 bg-ink/40 px-3.5 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md rtl:tracking-normal">
            {copy.before}
          </span>
          <span className="rounded-full border border-white/40 bg-white/75 px-3.5 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink backdrop-blur-md rtl:tracking-normal">
            {copy.after}
          </span>
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white/85 shadow-[0_0_20px_rgba(255,255,255,0.5)]"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/90 text-ink shadow-[0_8px_28px_rgba(9,45,46,0.22)] backdrop-blur-md sm:size-12">
            <ChevronLeft className="me-2 size-3.5" strokeWidth={2} />
            <ChevronRight className="ms-2 size-3.5" strokeWidth={2} />
          </span>
        </div>

        <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/25 bg-ink/35 px-3.5 py-1.5 backdrop-blur-md">
          <span className="h-px w-4 bg-white/45" />
          <span className="text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-white/85">
            {copy.drag}
          </span>
          <span className="h-px w-4 bg-white/45" />
        </div>

        <input
          type="range"
          min="4"
          max="96"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={copy.drag}
          aria-valuetext={`${position}% ${copy.after}`}
          className="absolute inset-0 z-20 size-full cursor-ew-resize appearance-none bg-transparent opacity-0"
        />
      </div>
    </div>
  );
}
