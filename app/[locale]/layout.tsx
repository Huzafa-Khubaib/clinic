import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactDock } from "@/components/layout/ContactDock";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, locales, type Locale } from "@/lib/i18n";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#0a2b2c",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    return {};
  }
  const locale: Locale = rawLocale;
  const dictionary = getDictionary(locale);

  return {
    metadataBase: new URL(site.siteUrl),
    title: {
      default: dictionary.meta.title,
      template: dictionary.meta.titleTemplate,
    },
    description: dictionary.meta.description,
    keywords: [...dictionary.meta.keywords],
    applicationName: dictionary.brand.name,
    authors: [{ name: dictionary.brand.name }],
    creator: "Ethical Technology",
    publisher: dictionary.brand.name,
    formatDetection: { telephone: true, address: true, email: true },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        ar: "/ar",
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website",
      siteName: dictionary.brand.name,
      locale: locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_SA",
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      url: `/${locale}`,
      images: [
        {
          url: "/images/og-image.jpg",
          width: 1200,
          height: 630,
          alt: dictionary.meta.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      images: ["/images/og-image.jpg"],
    },
    icons: {
      icon: "/icon.svg",
      apple: "/icon.svg",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale: rawLocale } = await params;

  if (!isLocale(rawLocale)) {
    notFound();
  }

  const locale: Locale = rawLocale;
  const dictionary = getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.siteUrl}/#website`,
        url: site.siteUrl,
        name: dictionary.brand.name,
        inLanguage: locale === "ar" ? "ar-SA" : "en-US",
        publisher: { "@id": `${site.siteUrl}/#clinic` },
      },
      {
        "@type": ["Dentist", "LocalBusiness", "MedicalClinic"],
        "@id": `${site.siteUrl}/#clinic`,
        name: dictionary.brand.name,
        alternateName:
          locale === "ar" ? site.name.en : site.name.ar,
        description: dictionary.meta.description,
        url: `${site.siteUrl}/${locale}`,
        image: `${site.siteUrl}/images/og-image.jpg`,
        telephone: site.phone,
        medicalSpecialty: ["Dentistry", "Dermatology"],
        currenciesAccepted: "SAR",
        paymentAccepted:
          "Credit Card, Debit Card, NFC Mobile Payments",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "5124 Prince Faisal Bin Fahd Road, Al Hizam Al Akhdar District, Unit 512",
          addressLocality: "Al Khobar",
          postalCode: "34433",
          addressCountry: "SA",
        },
        areaServed: {
          "@type": "City",
          name: "Al Khobar",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: site.rating.toFixed(1),
          reviewCount: site.reviewCount,
          bestRating: "5",
          worstRating: "1",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Saturday",
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
            ],
            opens: "09:00",
            closes: "22:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Thursday",
            opens: "09:00",
            closes: "21:00",
          },
        ],
        amenityFeature: [
          {
            "@type": "LocationFeatureSpecification",
            name: "Wheelchair accessible entrance",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Free parking",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Credit card and NFC payments",
            value: true,
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Dental and dermatology services",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "MedicalProcedure",
              name: service.title.en,
              alternateName: service.title.ar,
              url: `${site.siteUrl}/${locale}/services/${service.slug}`,
            },
          })),
        },
      },
    ],
  };

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${jakarta.variable} ${plexArabic.variable} h-full antialiased`}
    >
      <body
        className={`flex min-h-full flex-col bg-white ${
          locale === "ar" ? "font-arabic" : "font-sans"
        }`}
      >
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          {dictionary.common.skipToContent}
        </a>
        <Header
          locale={locale}
          nav={dictionary.nav}
          common={dictionary.common}
          brand={dictionary.brand}
          topbar={dictionary.topbar}
          whatsappMessage={dictionary.whatsapp.defaultMessage}
        />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} dictionary={dictionary} />
        <ContactDock locale={locale} dictionary={dictionary} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
