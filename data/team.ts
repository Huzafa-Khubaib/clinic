import type { Localized } from "@/lib/localized";

export type TeamMember = {
  id: string;
  name: Localized;
  role: Localized;
  focus: Localized;
  image: string;
  imagePosition: string;
  tags: Localized<string[]>;
};

// Sample profiles for concept presentation. Replace names, photography and
// credentials with the clinic's verified team information before launch.
export const team: TeamMember[] = [
  {
    id: "doctor-1",
    name: { en: "Dr. Layla Al-Harbi", ar: "د. ليلى الحربي" },
    role: {
      en: "Cosmetic & Restorative Dentist",
      ar: "طبيبة أسنان تجميلية وترميمية",
    },
    focus: {
      en: "Smile design, porcelain veneers and minimally invasive dentistry.",
      ar: "تصميم الابتسامة، الفينير الخزفي وطب الأسنان المحافظ.",
    },
    image: "/images/doctor-3.jpg",
    imagePosition: "50% 28%",
    tags: {
      en: ["Hollywood Smile", "Smile Design"],
      ar: ["ابتسامة هوليوود", "تصميم الابتسامة"],
    },
  },
  {
    id: "doctor-2",
    name: { en: "Dr. Omar Al-Qahtani", ar: "د. عمر القحطاني" },
    role: {
      en: "Implant & Oral Surgery Specialist",
      ar: "استشاري زراعة وجراحة الفم والأسنان",
    },
    focus: {
      en: "Guided implants, oral surgery and full-mouth rehabilitation.",
      ar: "الزراعة الموجّهة، جراحة الفم وإعادة تأهيل الفم بالكامل.",
    },
    image: "/images/doctor-2.jpg",
    imagePosition: "50% 38%",
    tags: {
      en: ["Dental Implants", "Oral Surgery"],
      ar: ["زراعة الأسنان", "جراحة الفم"],
    },
  },
  {
    id: "doctor-3",
    name: { en: "Dr. Nour Al-Dossary", ar: "د. نور الدوسري" },
    role: {
      en: "Dermatology & Laser Specialist",
      ar: "أخصائية الجلدية والليزر",
    },
    focus: {
      en: "Acne, pigmentation, skin rejuvenation and laser medicine.",
      ar: "حب الشباب، التصبغات، تجديد البشرة وطب الليزر.",
    },
    image: "/images/doctor-4.jpg",
    imagePosition: "50% 25%",
    tags: {
      en: ["Medical Dermatology", "Laser"],
      ar: ["الجلدية الطبية", "الليزر"],
    },
  },
];
