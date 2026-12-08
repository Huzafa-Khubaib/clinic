import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, type Locale } from "@/lib/i18n";
import { site } from "@/data/site";
import { Hero } from "@/components/sections/Hero";
import { TrustStats } from "@/components/sections/TrustStats";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyUs } from "@/components/sections/WhyUs";
import { Transformation } from "@/components/sections/Transformation";
import { TeamSection } from "@/components/sections/TeamSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { BookingSection } from "@/components/sections/BookingSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    return {};
  }
  const locale = rawLocale;
  const dictionary = getDictionary(locale);
  const path = `/${locale}`;

  return {
    title: { absolute: dictionary.meta.title },
    description: dictionary.meta.description,
    alternates: {
      canonical: path,
      languages: {
        en: "/en",
        ar: "/ar",
        "x-default": "/en",
      },
    },
    openGraph: {
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      url: path,
      siteName: dictionary.brand.name,
      locale: locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_SA",
      type: "website",
      images: [
        {
          url: `${site.siteUrl}/images/og-image.jpg`,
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
      images: [`${site.siteUrl}/images/og-image.jpg`],
    },
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    notFound();
  }
  const locale: Locale = rawLocale;
  const dictionary = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dictionary={dictionary} />
      <TrustStats dictionary={dictionary} />
      <ServicesSection locale={locale} dictionary={dictionary} />
      <WhyUs locale={locale} dictionary={dictionary} />
      <Transformation locale={locale} dictionary={dictionary} />
      <TeamSection locale={locale} dictionary={dictionary} />
      <ReviewsSection locale={locale} dictionary={dictionary} />
      <BookingSection locale={locale} dictionary={dictionary} />
      <FaqSection dictionary={dictionary} />
      <ContactSection locale={locale} dictionary={dictionary} />
    </>
  );
}
