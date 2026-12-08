import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { locales } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const homePages: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${site.siteUrl}/${locale}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 1,
    alternates: {
      languages: {
        en: `${site.siteUrl}/en`,
        ar: `${site.siteUrl}/ar`,
      },
    },
  }));

  const servicePages: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    services.map((service) => ({
      url: `${site.siteUrl}/${locale}/services/${service.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: {
          en: `${site.siteUrl}/en/services/${service.slug}`,
          ar: `${site.siteUrl}/ar/services/${service.slug}`,
        },
      },
    })),
  );

  return [...homePages, ...servicePages];
}
