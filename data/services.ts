import type { Localized } from "@/lib/localized";

export type ServiceCategory = "dental" | "skin";

export type ServiceIcon =
  | "sparkles"
  | "gem"
  | "implant"
  | "alignment"
  | "whitening"
  | "rootCanal"
  | "derma"
  | "laser";

export type Service = {
  slug: string;
  category: ServiceCategory;
  icon: ServiceIcon;
  image: string;
  imagePosition?: string;
  imageAlt: Localized;
  title: Localized;
  tagline: Localized;
  short: Localized;
  overview: Localized;
  highlights: {
    title: Localized;
    description: Localized;
  }[];
  bestFor: Localized;
  duration: Localized;
};

export const services: Service[] = [
  {
    slug: "cosmetic-dentistry",
    category: "dental",
    icon: "sparkles",
    image: "/images/treatment.jpg",
    imagePosition: "50% 50%",
    imageAlt: {
      en: "A dentist discussing a digital smile plan with a patient in a bright treatment room",
      ar: "طبيب أسنان يناقش خطة ابتسامة رقمية مع مريضة في غرفة علاج مشرقة",
    },
    title: { en: "Cosmetic Dentistry", ar: "تجميل الأسنان" },
    tagline: { en: "Artistry, in balance", ar: "فنّ وتوازن" },
    short: {
      en: "Refined restorations and smile design, tailored to your facial harmony.",
      ar: "ترميمات دقيقة وتصميم ابتسامة متناسق مع ملامح وجهك.",
    },
    overview: {
      en: "Cosmetic dentistry is about more than changing teeth — it is about bringing your smile into balance with your face. Our clinicians use digital smile planning, conservative preparation and carefully layered materials to refine shape, shade and proportion while keeping the result unmistakably yours.",
      ar: "تجميل الأسنان لا يقتصر على تغيير شكل الأسنان، بل يهدف إلى إعادة التوازن بين ابتسامتك وملامح وجهك. يعتمد أطباؤنا على التخطيط الرقمي للابتسامة والتحضير المحافظ والمواد المتناسقة لتحسين الشكل واللون والتناسب، مع الحفاظ على طابعك الطبيعي.",
    },
    highlights: [
      {
        title: { en: "Digital smile preview", ar: "معاينة رقمية للابتسامة" },
        description: {
          en: "See the proposed design and talk through every detail before treatment begins.",
          ar: "شاهد التصميم المقترح وناقش كل التفاصيل قبل بدء العلاج.",
        },
      },
      {
        title: { en: "Conservative by design", ar: "الحفاظ على أسنانك أولًا" },
        description: {
          en: "We protect healthy tooth structure and choose the least invasive option that delivers the result.",
          ar: "نحافظ على بنية الأسنان السليمة ونختار أقل الخيارات تدخلًا لتحقيق النتيجة المطلوبة.",
        },
      },
      {
        title: { en: "Detail in every layer", ar: "دقة في كل تفصيل" },
        description: {
          en: "Shade, translucency and texture are matched to the rest of your teeth for a seamless finish.",
          ar: "نطابق اللون والشفافية والملمس مع بقية الأسنان لنتيجة متناسقة وطبيعية.",
        },
      },
    ],
    bestFor: {
      en: "Chipped, worn, uneven or discoloured teeth — or anyone considering a complete smile refresh.",
      ar: "الأسنان المتكسرة أو المتآكلة أو غير المنتظمة أو المتغيرة اللون، أو لمن يرغب في تجديد ابتسامته بالكامل.",
    },
    duration: { en: "45–60 min consultation", ar: "استشارة 45–60 دقيقة" },
  },
  {
    slug: "veneers-hollywood-smile",
    category: "dental",
    icon: "gem",
    image: "/images/hero-smile.jpg",
    imagePosition: "50% 34%",
    imageAlt: {
      en: "Close portrait of a woman with a bright, natural-looking smile",
      ar: "صورة قريبة لامرأة بابتسامة مشرقة وطبيعية",
    },
    title: { en: "Veneers / Hollywood Smile", ar: "الفينير / ابتسامة هوليوود" },
    tagline: { en: "Porcelain, perfected", ar: "خزفٌ بإتقان" },
    short: {
      en: "Ultra-thin porcelain veneers for a luminous, beautifully natural smile.",
      ar: "قشور خزفية رقيقة لابتسامة مشرقة ومظهر طبيعي أخّاذ.",
    },
    overview: {
      en: "Hand-crafted porcelain veneers can transform the appearance of your smile with minimal tooth reduction. Every case starts with a facial and smile assessment, a digital preview and a trial smile, so you can see the direction before any permanent work begins.",
      ar: "يمكن لقشور البورسلين المصنوعة بعناية أن تمنح ابتسامتك تحولًا لافتًا مع الحد الأدنى من برد الأسنان. تبدأ كل حالة بتقييم الوجه والابتسامة، ثم معاينة رقمية وابتسامة تجريبية لتشاهد النتيجة قبل أي إجراء دائم.",
    },
    highlights: [
      {
        title: { en: "A preview you can see", ar: "معاينة قبل التنفيذ" },
        description: {
          en: "Try on your new smile with a temporary mock-up before we finalise the design.",
          ar: "جرّب ابتسامتك الجديدة عبر نموذج مؤقت قبل اعتماد التصميم النهائي.",
        },
      },
      {
        title: { en: "Ultra-thin porcelain", ar: "خزف فائق الرقة" },
        description: {
          en: "Minimally invasive preparation preserves more of your natural enamel.",
          ar: "تحضير محافظ يحافظ على أكبر قدر من مينا أسنانك الطبيعية.",
        },
      },
      {
        title: { en: "Character, not uniformity", ar: "طابع طبيعي لا متطابق" },
        description: {
          en: "Each veneer is shaped and shaded to suit your face — never a one-size-fits-all smile.",
          ar: "يُصمم كل فينير ويُلوّن بما يناسب وجهك، بعيدًا عن الابتسامة النمطية المتطابقة.",
        },
      },
    ],
    bestFor: {
      en: "Discoloured, chipped, gapped or slightly misaligned front teeth where a refined, long-lasting change is desired.",
      ar: "الأسنان الأمامية المتغيرة اللون أو المتكسرة أو المتباعدة أو غير المنتظمة عند الرغبة في تحوّل راقٍ وطويل الأمد.",
    },
    duration: { en: "2–3 visits • 60–90 min each", ar: "2–3 زيارات • 60–90 دقيقة لكل زيارة" },
  },
  {
    slug: "dental-implants",
    category: "dental",
    icon: "implant",
    image: "/images/clinic-interior.jpg",
    imagePosition: "50% 55%",
    imageAlt: {
      en: "A bright, modern dental treatment suite with advanced equipment",
      ar: "غرفة علاج أسنان حديثة ومشرقة مجهزة بأحدث التقنيات",
    },
    title: { en: "Dental Implants", ar: "زراعة الأسنان" },
    tagline: { en: "A lasting foundation", ar: "أساسٌ يدوم" },
    short: {
      en: "Permanent, natural-feeling tooth replacement with guided precision.",
      ar: "تعويض دائم للأسنان بإحساس طبيعي ودقة موجّهة.",
    },
    overview: {
      en: "Whether you are missing one tooth or several, implants replace the root as well as the crown to restore comfort, function and confidence. Guided 3D planning allows us to position each implant with precision and plan the final tooth before surgery.",
      ar: "سواء كنت تفقد سنًا واحدًا أو عدة أسنان، تعيد الزراعة الجذر والتاج معًا لاستعادة الراحة والوظيفة والثقة. يتيح التخطيط الثلاثي الأبعاد الموجّه تحديد موضع كل زرعة بدقة وتخطيط السن النهائي قبل الإجراء.",
    },
    highlights: [
      {
        title: { en: "Guided precision", ar: "دقة موجّهة" },
        description: {
          en: "3D scans and surgical guides support accurate, considered implant placement.",
          ar: "تدعم الأشعة والمسحات ثلاثية الأبعاد والأدلة الجراحية وضع الزرعات بدقة ودراسة.",
        },
      },
      {
        title: { en: "Bone-first planning", ar: "تخطيط يبدأ من العظم" },
        description: {
          en: "We assess bone quality and your medical history before recommending a treatment path.",
          ar: "نقيّم جودة العظم وتاريخك الطبي قبل التوصية بمسار العلاج المناسب.",
        },
      },
      {
        title: { en: "Teeth that feel like yours", ar: "أسنان تشعر أنها لك" },
        description: {
          en: "The final crown is shaped and shaded to blend with your natural smile.",
          ar: "يُصمم التاج النهائي ويُلوّن لينسجم مع ابتسامتك الطبيعية.",
        },
      },
    ],
    bestFor: {
      en: "Single or multiple missing teeth, or loose dentures that need a more stable solution.",
      ar: "فقدان سن واحد أو عدة أسنان، أو أطقم متحركة غير ثابتة تحتاج إلى حل أكثر استقرارًا.",
    },
    duration: { en: "90 min consultation & scan", ar: "استشارة وأشعة 90 دقيقة" },
  },
  {
    slug: "orthodontics",
    category: "dental",
    icon: "alignment",
    image: "/images/treatment.jpg",
    imagePosition: "50% 35%",
    imageAlt: {
      en: "Clear orthodontic aligner consultation in a modern dental clinic",
      ar: "استشارة لتقويم الأسنان الشفاف في عيادة أسنان حديثة",
    },
    title: { en: "Orthodontics", ar: "تقويم الأسنان" },
    tagline: { en: "Alignment, refined", ar: "اصطفافٌ متقن" },
    short: {
      en: "Clear aligners and modern braces for beautifully aligned teeth.",
      ar: "تقويم شفاف وأقواس حديثة لاصطفاف أسنان جميل.",
    },
    overview: {
      en: "Straight teeth are easier to care for and can transform the way your smile looks and feels. We offer clear aligners and modern fixed braces for teens and adults, with digital planning that maps each stage of movement and keeps you in control.",
      ar: "الأسنان المنتظمة أسهل في العناية ويمكن أن تغيّر مظهر ابتسامتك وإحساسك بها. نقدم التقويم الشفاف والأقواس الثابتة الحديثة للمراهقين والبالغين، مع تخطيط رقمي يوضح كل مرحلة من مراحل الحركة ويمنحك وضوحًا كاملًا.",
    },
    highlights: [
      {
        title: { en: "Clear aligners", ar: "تقويم شفاف" },
        description: {
          en: "Removable, discreet aligners that fit around your lifestyle.",
          ar: "أجهزة شفافة قابلة للإزالة تتناسب مع يومك.",
        },
      },
      {
        title: { en: "Modern fixed braces", ar: "أقواس ثابتة حديثة" },
        description: {
          en: "Compact ceramic and metal options for more complex movement.",
          ar: "خيارات خزفية ومعدنية مدمجة للحركات الأكثر تعقيدًا.",
        },
      },
      {
        title: { en: "Progress you can follow", ar: "تقدم واضح تراه" },
        description: {
          en: "Digital scans and regular reviews keep treatment on track from day one.",
          ar: "مسحات رقمية ومراجعات منتظمة تضمن سير العلاج وفق الخطة من اليوم الأول.",
        },
      },
    ],
    bestFor: {
      en: "Crowded, spaced or misaligned teeth in adults and teens seeking a more confident smile.",
      ar: "الأسنان المزدحمة أو المتباعدة أو غير المنتظمة لدى البالغين والمراهقين الباحثين عن ابتسامة أكثر ثقة.",
    },
    duration: { en: "45–60 min consultation", ar: "استشارة 45–60 دقيقة" },
  },
  {
    slug: "teeth-whitening",
    category: "dental",
    icon: "whitening",
    image: "/images/hero-smile.jpg",
    imagePosition: "50% 38%",
    imageAlt: {
      en: "A woman smiling after a professional teeth whitening treatment",
      ar: "امرأة تبتسم بعد جلسة تبييض احترافية للأسنان",
    },
    title: { en: "Teeth Whitening", ar: "تبييض الأسنان" },
    tagline: { en: "Radiance, safely", ar: "إشراقٌ بأمان" },
    short: {
      en: "Gentle, enamel-safe whitening for a visibly brighter smile.",
      ar: "تبييض لطيف وآمن للمينا لابتسامة أكثر إشراقًا.",
    },
    overview: {
      en: "Professional whitening is not about the brightest possible shade — it is about a healthy, luminous result that still suits your complexion. We assess sensitivity and enamel health first, then choose an in-clinic or take-home protocol that is both effective and gentle.",
      ar: "التبييض الاحترافي لا يهدف إلى أفتح درجة ممكنة، بل إلى نتيجة صحية ومشرقة تتناسب مع لون بشرتك. نقيّم حساسية الأسنان وصحة المينا أولًا، ثم نختار بروتوكولًا داخل العيادة أو منزليًا يجمع بين الفعالية واللطف.",
    },
    highlights: [
      {
        title: { en: "Enamel-safe approach", ar: "نهج آمن للمينا" },
        description: {
          en: "Desensitising care and shade monitoring keep your comfort front of mind.",
          ar: "عناية لتقليل الحساسية ومتابعة للدرجات تحافظ على راحتك طوال الجلسة.",
        },
      },
      {
        title: { en: "A protocol made for you", ar: "بروتوكول مخصص لك" },
        description: {
          en: "In-clinic, take-home or combined whitening based on your goals and sensitivity.",
          ar: "تبييض داخل العيادة أو منزلي أو مدمج حسب أهدافك ودرجة حساسيتك.",
        },
      },
      {
        title: { en: "Care that lasts", ar: "نتيجة تدوم" },
        description: {
          en: "Simple aftercare guidance helps protect your result between visits.",
          ar: "إرشادات بسيطة للعناية تساعد في الحفاظ على النتيجة بين الزيارات.",
        },
      },
    ],
    bestFor: {
      en: "Healthy teeth with staining from coffee, tea, tobacco or the natural ageing of enamel.",
      ar: "الأسنان السليمة التي تعاني من تصبغات القهوة أو الشاي أو التبغ أو التغير الطبيعي للمينا مع الوقت.",
    },
    duration: { en: "60–90 min in-clinic", ar: "60–90 دقيقة داخل العيادة" },
  },
  {
    slug: "root-canal",
    category: "dental",
    icon: "rootCanal",
    image: "/images/treatment.jpg",
    imagePosition: "65% 50%",
    imageAlt: {
      en: "A dentist using precision equipment during a gentle root canal treatment",
      ar: "طبيب أسنان يستخدم أجهزة دقيقة خلال علاج عصب لطيف",
    },
    title: { en: "Root Canal Therapy", ar: "علاج عصب الأسنان" },
    tagline: { en: "Comfort, preserved", ar: "راحةٌ محفوظة" },
    short: {
      en: "Painless, microscope-assisted root canal therapy that saves your natural tooth.",
      ar: "علاج عصب دقيق بمساعدة المجهر وبدون ألم للحفاظ على سنّك الطبيعي.",
    },
    overview: {
      en: "A root canal should feel calm, not intimidating. Using magnification and rotary instruments, our endodontic team removes infection while preserving as much of the natural tooth as possible. Modern anaesthesia and a gentle technique keep the appointment comfortable from start to finish.",
      ar: "علاج العصب يجب أن يكون هادئًا لا مخيفًا. باستخدام التكبير والأدوات الدوّارة، يزيل فريق علاج الجذور العدوى مع الحفاظ على أكبر قدر ممكن من السن الطبيعي. التخدير الحديث والتقنية اللطيفة يجعلان الجلسة مريحة من البداية إلى النهاية.",
    },
    highlights: [
      {
        title: { en: "Magnified precision", ar: "دقة تحت التكبير" },
        description: {
          en: "Enhanced visibility helps us treat the canals thoroughly and conservatively.",
          ar: "رؤية معززة تساعدنا على علاج القنوات بدقة وبأقل تدخل ممكن.",
        },
      },
      {
        title: { en: "Comfort-led anaesthesia", ar: "تخدير يراعي راحتك" },
        description: {
          en: "A considered numbing routine, including options for anxious patients.",
          ar: "أسلوب تخدير مدروس، مع خيارات تناسب المرضى القلقين.",
        },
      },
      {
        title: { en: "Save the natural tooth", ar: "الحفاظ على السن الطبيعي" },
        description: {
          en: "Where possible, we preserve your tooth instead of removing it.",
          ar: "نحافظ على سنّك كلما أمكن بدلًا من خلعه.",
        },
      },
    ],
    bestFor: {
      en: "Deep decay, infection or persistent tooth pain where the natural tooth can still be saved.",
      ar: "التسوس العميق أو العدوى أو ألم الأسنان المستمر عندما يكون الحفاظ على السن الطبيعي ممكنًا.",
    },
    duration: { en: "60–90 min appointment", ar: "جلسة من 60–90 دقيقة" },
  },
  {
    slug: "dermatology",
    category: "skin",
    icon: "derma",
    image: "/images/derma.jpg",
    imagePosition: "50% 45%",
    imageAlt: {
      en: "A skincare specialist applying a calming facial treatment",
      ar: "أخصائية عناية بالبشرة تضع علاجًا مهدئًا للوجه",
    },
    title: { en: "Dermatology", ar: "الجلدية" },
    tagline: { en: "Skin, considered", ar: "عناية مدروسة بالبشرة" },
    short: {
      en: "Consultant-led care for acne, pigmentation, ageing and more.",
      ar: "رعاية بإشراف استشاريين لحب الشباب والتصبغات والشيخوخة وغيرها.",
    },
    overview: {
      en: "Healthy skin is a process, not a single treatment. Our dermatology consultations look at your skin history, lifestyle and goals before building a plan that may combine medical care, in-clinic treatments and a simple home routine you can actually keep up with.",
      ar: "البشرة الصحية رحلة مستمرة وليست علاجًا واحدًا. تبدأ استشاراتنا الجلدية بدراسة تاريخ بشرتك ونمط حياتك وأهدافك، ثم نبني خطة قد تجمع بين الرعاية الطبية والعلاجات داخل العيادة وروتين منزلي بسيط يمكنك الالتزام به.",
    },
    highlights: [
      {
        title: { en: "Consultant-led assessment", ar: "تقييم بإشراف استشاري" },
        description: {
          en: "A clear diagnosis and honest conversation about what will — and will not — help.",
          ar: "تشخيص واضح وحوار صريح حول ما سيساعد بشرتك وما لن يفيدها.",
        },
      },
      {
        title: { en: "Personalised skin plans", ar: "خطط مخصصة للبشرة" },
        description: {
          en: "Medical and aesthetic care combined around your skin type and priorities.",
          ar: "رعاية طبية وتجميلية مدمجة وفق نوع بشرتك وأولوياتك.",
        },
      },
      {
        title: { en: "Care beyond the clinic", ar: "عناية تتجاوز العيادة" },
        description: {
          en: "A realistic home routine designed to support your in-clinic results.",
          ar: "روتين منزلي واقعي يدعم نتائج العلاج داخل العيادة.",
        },
      },
    ],
    bestFor: {
      en: "Acne, pigmentation, texture, sensitivity, signs of ageing and general skin-health concerns.",
      ar: "حب الشباب، التصبغات، ملمس البشرة، الحساسية، علامات التقدم بالعمر ومخاوف صحة البشرة عامة.",
    },
    duration: { en: "30–45 min consultation", ar: "استشارة 30–45 دقيقة" },
  },
  {
    slug: "laser-treatments",
    category: "skin",
    icon: "laser",
    image: "/images/derma.jpg",
    imagePosition: "70% 50%",
    imageAlt: {
      en: "A dermatology professional preparing a gentle laser skin treatment",
      ar: "مختصة جلدية تحضّر جلسة ليزر لطيفة للبشرة",
    },
    title: { en: "Laser Treatments", ar: "علاجات الليزر" },
    tagline: { en: "Light, precisely", ar: "ضوءٌ بدقة" },
    short: {
      en: "Advanced laser solutions for resurfacing, hair removal and skin rejuvenation.",
      ar: "حلول ليزر متقدمة لتجديد البشرة وإزالة الشعر وتحسين ملمسها.",
    },
    overview: {
      en: "Laser treatments work best when the technology, settings and timing are matched to your skin. We begin with a skin-type assessment and a clear conversation about what laser can — and cannot — achieve, then create a phased plan with comfort and safety at its centre.",
      ar: "تأتي أفضل نتائج الليزر عندما تتوافق التقنية والإعدادات والتوقيت مع بشرتك. نبدأ بتقييم نوع البشرة وحوار واضح حول ما يمكن أن يحققه الليزر وما لا يمكنه تحقيقه، ثم نضع خطة مرحلية تضع الراحة والسلامة في المقام الأول.",
    },
    highlights: [
      {
        title: { en: "Medical-grade platforms", ar: "أجهزة طبية متقدمة" },
        description: {
          en: "Modern laser technology selected for your skin concern and tone.",
          ar: "تقنيات ليزر حديثة تُختار بناءً على مشكلة بشرتك ولونها.",
        },
      },
      {
        title: { en: "Settings made for you", ar: "إعدادات مخصصة لك" },
        description: {
          en: "Treatments are calibrated to your skin type, sensitivity and goals.",
          ar: "تُعاير الجلسات وفق نوع بشرتك وحساسيتها وأهدافك.",
        },
      },
      {
        title: { en: "Comfort & aftercare", ar: "راحة ومتابعة" },
        description: {
          en: "Cooling, aftercare and clear expectations around every session.",
          ar: "تبريد وعناية لاحقة وتوقعات واضحة قبل كل جلسة وبعدها.",
        },
      },
    ],
    bestFor: {
      en: "Unwanted hair, uneven texture, pigmentation, redness, fine lines and skin rejuvenation.",
      ar: "إزالة الشعر غير المرغوب، ملمس البشرة غير المتجانس، التصبغات، الاحمرار، الخطوط الدقيقة وتجديد البشرة.",
    },
    duration: { en: "30–60 min per session", ar: "30–60 دقيقة لكل جلسة" },
  },
];

export const serviceCategories: Record<ServiceCategory, Localized> = {
  dental: { en: "Dental", ar: "الأسنان" },
  skin: { en: "Skin & Laser", ar: "الجلدية والليزر" },
};

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
