import type { Localized } from "@/lib/localized";

export type Testimonial = {
  id: number;
  quote: Localized;
  author: Localized;
  initial: string;
  treatment: Localized;
  rating: number;
};

// Sample testimonial copy for design presentation only. Replace with verified,
// approved patient reviews before launch.
export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: {
      en: "I was nervous about veneers, but the team planned every detail with me. My smile looks bright, natural and completely like my own.",
      ar: "كنت متوترة بشأن الفينير، لكن الفريق خطّط معي لكل تفصيل. ابتسامتي الآن مشرقة وطبيعية وتشبهني تمامًا.",
    },
    author: { en: "Sara A.", ar: "سارة أ." },
    initial: "S",
    treatment: { en: "Hollywood Smile", ar: "ابتسامة هوليوود" },
    rating: 5,
  },
  {
    id: 2,
    quote: {
      en: "I came in with tooth pain and left after a root canal I genuinely didn't feel. The follow-up care was just as thoughtful.",
      ar: "جئت وأنا أشعر بألم في الأسنان، وغادرت بعد علاج عصب لم أشعر به فعليًا. كانت المتابعة بعد الجلسة بنفس الاهتمام.",
    },
    author: { en: "Fahad M.", ar: "فهد م." },
    initial: "F",
    treatment: { en: "Root Canal Therapy", ar: "علاج عصب الأسنان" },
    rating: 5,
  },
  {
    id: 3,
    quote: {
      en: "The clinic is calm, spotless and beautifully designed. It feels more like a quiet spa than a dental visit.",
      ar: "العيادة هادئة ونظيفة وتصميمها جميل. التجربة أشبه بمنتجع هادئ أكثر من زيارة أسنان.",
    },
    author: { en: "Noura K.", ar: "نورة ك." },
    initial: "N",
    treatment: { en: "Hygiene & Whitening", ar: "تنظيف وتبييض" },
    rating: 5,
  },
  {
    id: 4,
    quote: {
      en: "My implant consultation was the clearest I've had. Every option, timeline and cost was explained before we started.",
      ar: "كانت استشارة الزراعة الأوضح التي حصلت عليها. شُرحت لي كل الخيارات والجدول الزمني والتكلفة قبل البدء.",
    },
    author: { en: "Abdullah S.", ar: "عبدالله س." },
    initial: "A",
    treatment: { en: "Dental Implants", ar: "زراعة الأسنان" },
    rating: 4,
  },
  {
    id: 5,
    quote: {
      en: "After a course of laser sessions, my skin feels calmer and looks more even. The team was honest about what to expect.",
      ar: "بعد سلسلة جلسات ليزر، أصبحت بشرتي أكثر هدوءًا وتجانسًا. كان الفريق صريحًا بشأن النتائج المتوقعة.",
    },
    author: { en: "Reem H.", ar: "ريم ح." },
    initial: "R",
    treatment: { en: "Laser & Skin", ar: "الليزر والبشرة" },
    rating: 5,
  },
];
