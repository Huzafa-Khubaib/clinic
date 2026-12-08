import type { Localized } from "@/lib/localized";

export type OpeningHour = {
  /** JavaScript Date#getDay() value in Asia/Riyadh: Sunday = 0 … Saturday = 6 */
  dayIndex: number;
  day: Localized;
  shortDay: Localized;
  open: string | null;
  close: string | null;
};

export const site = {
  name: {
    en: "Crystal Dental & Derma Clinics",
    ar: "عيادات كريستال لطب الأسنان والجلدية",
  } satisfies Localized,
  shortName: {
    en: "Crystal Clinics",
    ar: "عيادات كريستال",
  } satisfies Localized,
  phone: "+966 50 293 8294",
  phoneHref: "tel:+966502938294",
  whatsapp: "966502938294",
  address: {
    full: {
      en: "5124 Prince Faisal Bin Fahd Road, Al Hizam Al Akhdar District, Unit 512, Al Khobar 34433, Saudi Arabia",
      ar: "5124 طريق الأمير فيصل بن فهد، حي الحزام الأخضر، الوحدة 512، الخبر 34433، المملكة العربية السعودية",
    } satisfies Localized,
    short: {
      en: "Al Hizam Al Akhdar, Al Khobar",
      ar: "الحزام الأخضر، الخبر",
    } satisfies Localized,
    lines: {
      en: [
        "5124 Prince Faisal Bin Fahd Road",
        "Al Hizam Al Akhdar District, Unit 512",
        "Al Khobar 34433, Saudi Arabia",
      ],
      ar: [
        "5124 طريق الأمير فيصل بن فهد",
        "حي الحزام الأخضر، الوحدة 512",
        "الخبر 34433، المملكة العربية السعودية",
      ],
    } satisfies Localized<string[]>,
  },
  rating: 4.1,
  reviewCount: 711,
  timezone: "Asia/Riyadh",
  hours: [
    {
      dayIndex: 6,
      day: { en: "Saturday", ar: "السبت" },
      shortDay: { en: "Sat", ar: "السبت" },
      open: "09:00",
      close: "22:00",
    },
    {
      dayIndex: 0,
      day: { en: "Sunday", ar: "الأحد" },
      shortDay: { en: "Sun", ar: "الأحد" },
      open: "09:00",
      close: "22:00",
    },
    {
      dayIndex: 1,
      day: { en: "Monday", ar: "الاثنين" },
      shortDay: { en: "Mon", ar: "الاثنين" },
      open: "09:00",
      close: "22:00",
    },
    {
      dayIndex: 2,
      day: { en: "Tuesday", ar: "الثلاثاء" },
      shortDay: { en: "Tue", ar: "الثلاثاء" },
      open: "09:00",
      close: "22:00",
    },
    {
      dayIndex: 3,
      day: { en: "Wednesday", ar: "الأربعاء" },
      shortDay: { en: "Wed", ar: "الأربعاء" },
      open: "09:00",
      close: "22:00",
    },
    {
      dayIndex: 4,
      day: { en: "Thursday", ar: "الخميس" },
      shortDay: { en: "Thu", ar: "الخميس" },
      open: "09:00",
      close: "21:00",
    },
    {
      dayIndex: 5,
      day: { en: "Friday", ar: "الجمعة" },
      shortDay: { en: "Fri", ar: "الجمعة" },
      open: null,
      close: null,
    },
  ] satisfies OpeningHour[],
  amenities: {
    en: [
      "Wheelchair accessible entrance",
      "Complimentary on-site parking",
      "Credit, debit & NFC payments",
    ],
    ar: [
      "مدخل مهيأ لذوي الاحتياجات الخاصة",
      "مواقف سيارات مجانية",
      "الدفع بالبطاقات والدفع اللاتلامسي",
    ],
  } satisfies Localized<string[]>,
  social: [
    { key: "instagram", label: "Instagram", href: "#" },
    { key: "snapchat", label: "Snapchat", href: "#" },
    { key: "tiktok", label: "TikTok", href: "#" },
  ],
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://crystal-clinics-demo.vercel.app",
  designBy: "Ethical Technology",
} as const;

const mapQuery = encodeURIComponent(
  "Crystal Dental & Derma Clinics, Prince Faisal Bin Fahd Road, Al Khobar, Saudi Arabia",
);

export const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed&z=15`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
export const googleReviewsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
