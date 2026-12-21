// src/app/sitemap.ts
import { MetadataRoute } from "next";

import { KNOWLEDGE_PAGES_ENABLED } from "@/features/public/knowledge/lib/enabled";
import { indexableSlugs } from "@/features/public/knowledge/lib/queries";
import { knowledgeSitemap } from "@/features/public/knowledge/lib/sitemap-entries";

/* Rebuilt daily: the knowledge pages change whenever the knowledge base is re-shipped. */
export const revalidate = 86400;

/* Listing every knowledge page takes about 10 s, which is all a function gets
 * by default with Fluid Compute off (vercel.json). */
export const maxDuration = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Trim like robots.ts: the production env value carries a trailing newline,
  // which otherwise lands inside every <loc> after the homepage.
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://pathologybites.com")
    .trim()
    .replace(/\/+$/, "");
  const currentDate = new Date();

  const fixed: MetadataRoute.Sitemap = [
    // Homepage - highest priority
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },

    // Primary tool pages
    {
      url: `${baseUrl}/tools/virtual-slides`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tools/images`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tools/cell-quiz`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/tools/abpath`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    // Utility tools
    {
      url: `${baseUrl}/tools/citations`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/milan`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/genova`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/lupus-anticoagulant`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/flow`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/cell-counter`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/ihc`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/tools/image-converter`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },

    // Auth pages (indexable so users can find login/signup via search)
    {
      url: `${baseUrl}/login`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/signup`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },

    // Informational pages
    {
      url: `${baseUrl}/about`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },

    // Legal pages
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  // the marker and gene pages with content and the reviewed diagnosis pages (lib/indexing.ts);
  // none when they are off (a failed read: see sitemap-entries.ts)
  return [...fixed, ...(await knowledgeSitemap(baseUrl, indexableSlugs, KNOWLEDGE_PAGES_ENABLED))];
}
