import { MapPin, Navigation } from "lucide-react";
import type { Dictionary } from "@/messages/en";
import { cn } from "@/lib/cn";

type MapPreviewProps = {
  dictionary: Dictionary;
  className?: string;
};

export function MapPreview({ dictionary, className }: MapPreviewProps) {
  const { contact } = dictionary;

  return (
    <div
      className={cn(
        "relative h-full min-h-[30rem] w-full overflow-hidden bg-[#eaf5f2]",
        className,
      )}
      role="img"
      aria-label={contact.mapTitle}
    >
      <svg
        viewBox="0 0 800 760"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="map-dots"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="0.8" fill="#c9e3df" />
          </pattern>
          <linearGradient id="water" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#d9eeed" />
            <stop offset="1" stopColor="#c6e5e2" />
          </linearGradient>
        </defs>

        <rect width="800" height="760" fill="#edf7f5" />
        <rect width="800" height="760" fill="url(#map-dots)" opacity=".6" />

        <path
          d="M0 558C90 548 152 518 210 481c80-52 132-128 184-218 24-42 53-84 93-116 28-23 61-38 96-46v659H0V558Z"
          fill="url(#water)"
          opacity=".85"
        />
        <path
          d="M0 558C90 548 152 518 210 481c80-52 132-128 184-218 24-42 53-84 93-116 28-23 61-38 96-46"
          fill="none"
          stroke="#f9fdfc"
          strokeWidth="8"
          opacity=".9"
        />
        <path
          d="M0 590C100 578 168 545 228 505c79-54 128-131 183-220 23-38 50-74 84-105"
          fill="none"
          stroke="#b7dbd7"
          strokeWidth="1.2"
          strokeDasharray="5 7"
          opacity=".8"
        />

        <g fill="#f9fcfb" stroke="#dcece8" strokeWidth="1">
          <rect x="300" y="40" width="102" height="77" rx="7" />
          <rect x="414" y="24" width="128" height="94" rx="8" />
          <rect x="552" y="34" width="78" height="62" rx="7" />
          <rect x="642" y="18" width="120" height="96" rx="8" />
          <rect x="298" y="130" width="85" height="93" rx="8" />
          <rect x="394" y="133" width="132" height="88" rx="8" />
          <rect x="537" y="111" width="95" height="110" rx="8" />
          <rect x="645" y="129" width="122" height="92" rx="8" />
          <rect x="300" y="238" width="112" height="85" rx="8" />
          <rect x="424" y="233" width="95" height="94" rx="8" />
          <rect x="532" y="235" width="118" height="89" rx="8" />
          <rect x="662" y="235" width="100" height="91" rx="8" />
          <rect x="300" y="339" width="93" height="97" rx="8" />
          <rect x="406" y="340" width="127" height="92" rx="8" />
          <rect x="546" y="338" width="95" height="105" rx="8" />
          <rect x="653" y="340" width="125" height="91" rx="8" />
          <rect x="298" y="452" width="114" height="75" rx="8" />
          <rect x="424" y="446" width="92" height="82" rx="8" />
          <rect x="528" y="455" width="126" height="72" rx="8" />
          <rect x="666" y="445" width="101" height="81" rx="8" />
          <rect x="274" y="540" width="109" height="92" rx="8" />
          <rect x="394" y="542" width="131" height="86" rx="8" />
          <rect x="537" y="541" width="86" height="95" rx="8" />
          <rect x="635" y="540" width="139" height="84" rx="8" />
          <rect x="278" y="648" width="92" height="100" rx="8" />
          <rect x="383" y="641" width="113" height="100" rx="8" />
          <rect x="508" y="650" width="118" height="90" rx="8" />
          <rect x="639" y="638" width="124" height="104" rx="8" />
        </g>

        <g fill="#e4f3e8">
          <rect x="435" y="140" width="74" height="62" rx="18" />
          <circle cx="718" cy="291" r="30" />
          <rect x="318" y="352" width="63" height="69" rx="20" />
          <rect x="562" y="554" width="57" height="64" rx="18" />
        </g>

        <g fill="none" stroke="#d2e7e4" strokeWidth="6">
          <path d="M285 0v760" />
          <path d="M585 0v760" />
          <path d="M0 216h800" />
          <path d="M0 443h800" />
          <path d="M0 666h800" />
        </g>

        <g fill="none">
          <path
            d="M-30 610C130 594 254 552 338 456c62-71 105-170 152-260 38-72 87-123 156-153 52-23 110-32 174-26"
            stroke="#d9ebe7"
            strokeWidth="52"
            strokeLinecap="round"
          />
          <path
            d="M-30 610C130 594 254 552 338 456c62-71 105-170 152-260 38-72 87-123 156-153 52-23 110-32 174-26"
            stroke="#ffffff"
            strokeWidth="43"
            strokeLinecap="round"
          />
          <path
            d="M-30 610C130 594 254 552 338 456c62-71 105-170 152-260 38-72 87-123 156-153 52-23 110-32 174-26"
            stroke="#e8dfc9"
            strokeWidth="1.5"
            strokeDasharray="10 9"
            strokeLinecap="round"
            opacity=".9"
          />
          <path
            d="M228 -20c32 112 85 194 164 248 51 35 110 54 174 63 81 11 161 9 240-10"
            stroke="#d9ebe7"
            strokeWidth="30"
          />
          <path
            d="M228 -20c32 112 85 194 164 248 51 35 110 54 174 63 81 11 161 9 240-10"
            stroke="#ffffff"
            strokeWidth="23"
          />
          <path
            d="M780 300c-101 44-195 58-308 40-94-15-164-52-218-110"
            stroke="#e2efec"
            strokeWidth="13"
          />
          <path
            d="M780 300c-101 44-195 58-308 40-94-15-164-52-218-110"
            stroke="#fff"
            strokeWidth="8"
          />
        </g>

        <circle cx="511" cy="320" r="7" fill="#fff" opacity=".9" />
        <circle cx="522" cy="308" r="3" fill="#fff" opacity=".8" />
        <path
          d="M502 354c11 19 17 31 17 31s7-13 17-33"
          fill="#c29850"
          opacity=".25"
        />

        <g transform="translate(706 56)">
          <circle cx="24" cy="24" r="24" fill="#fff" opacity=".82" />
          <path d="M24 12l5 13-5-3-5 3 5-13Z" fill="#20706d" />
          <text
            x="24"
            y="39"
            textAnchor="middle"
            fill="#20706d"
            fontSize="6"
            fontFamily="Helvetica, Arial, sans-serif"
            fontWeight="700"
            letterSpacing=".5"
          >
            N
          </text>
        </g>
      </svg>

      <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />

      <span className="absolute start-4 top-4 rounded-full border border-white/80 bg-white/75 px-3 py-1.5 text-[0.57rem] font-bold uppercase tracking-[0.14em] text-ink/62 backdrop-blur-md rtl:tracking-normal">
        {contact.mapPreview}
      </span>

      <div className="absolute left-1/2 top-[38%] flex -translate-x-1/2 flex-col items-center">
        <span className="relative grid size-12 place-items-center rounded-full bg-ink text-gold-300 shadow-[0_16px_30px_-12px_rgba(10,43,44,0.6)] ring-4 ring-white/80">
          <span className="absolute inset-0 animate-pulse-ring rounded-full border border-ink/30" />
          <MapPin className="relative size-5" strokeWidth={1.8} />
        </span>
        <span className="mt-2 rounded-full border border-white/80 bg-white/85 px-3 py-1 text-[0.58rem] font-semibold text-ink shadow-soft backdrop-blur-md">
          {dictionary.brand.shortName}
        </span>
      </div>

      <div className="absolute end-4 top-[47%] hidden flex-col items-end sm:flex">
        <span className="rounded-md border border-white/60 bg-white/55 px-2 py-1 text-[0.5rem] font-semibold uppercase tracking-[0.12em] text-ink/52 backdrop-blur-sm rtl:tracking-normal">
          {contact.districtLabel}
        </span>
      </div>

      <div className="absolute bottom-[36%] start-[12%] hidden -rotate-[21deg] items-center gap-1.5 rounded-full bg-white/55 px-3 py-1 text-[0.5rem] font-semibold uppercase tracking-[0.12em] text-ink/46 backdrop-blur-sm sm:flex">
        <Navigation className="size-2.5" />
        {contact.roadLabel}
      </div>
    </div>
  );
}
