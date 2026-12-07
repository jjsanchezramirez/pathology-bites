// src/app/robots.ts
import { MetadataRoute } from "next";

/**
 * Disallow list of scraper, data-reseller and minor AI user agents,
 * superset of Cloudflare's old "Managed robots.txt" feature plus every
 * recent public AI crawler we've seen in our access logs.
 *
 * Sources kept in mind when curating:
 * - Cloudflare AI Bots verified-bots list (radar.cloudflare.com/ai-insights)
 * - darkvisitors.com user-agent registry
 * - Each vendor's published crawler docs (OpenAI, Anthropic, Google, etc.)
 *
 * Sorted alphabetically. Add new bots here rather than inline.
 */
const AI_AND_SCRAPER_BOTS: readonly string[] = [
  // User-initiated AI fetchers: a person asked an assistant to read a page. Kept blocked by
  // the owner's choice (Dec 2026); the search indexers below the list are what get us cited.
  "ChatGPT-User",
  "Claude-User",
  "Perplexity-User",
  "DuckAssistBot",

  // Google R&D crawling (not Search, not Gemini training — that is Google-Extended)
  "GoogleOther",
  "GoogleOther-Image",
  "GoogleOther-Video",

  // Meta speech-model crawler (Meta-ExternalAgent is in AI_TRAINING_BOTS)
  "FacebookBot",

  // Microsoft / Bing AI training (does not affect Bingbot core search)
  "Bingbot-Extended",

  // Bytedance / TikTok
  "Bytespider",

  // Cohere
  "cohere-ai",
  "cohere-training-data-crawler",

  // You.com
  "YouBot",

  // Diffbot
  "Diffbot",

  // Cloudflare-internal AI renderer (was in their managed block)
  "CloudflareBrowserRenderingCrawler",

  // AI2 (Allen Institute) — Dolma / OLMo training crawler
  "AI2Bot",
  "Ai2Bot-Dolma",

  // Huawei Petal Search / Pangu LLM
  "PetalBot",
  "PanguBot",

  // Webz.io (sells text feed to LLM trainers)
  "Webzio-Extended",
  "Omgili",
  "Omgilibot",

  // ImageSift / Hive (image dataset scraping)
  "ImagesiftBot",

  // iAsk.ai
  "iaskspider/2.0",

  // Timpi
  "Timpibot",

  // DataForSEO (sells crawled corpora)
  "DataForSeoBot",

  // Brightbot (Bright Data / formerly Luminati)
  "Brightbot 1.0",

  // Seekr — AI ranking + training
  "SeekrBot",

  // Pegasus Crawl
  "PegasusBot",

  // Alibaba / Tongyi Qianwen
  "TQ-AI-Search",
  "Qwen-Bot",

  // Turnitin (originality / training)
  "TurnitinBot",

  // Velen.io (scrapes corpus for LLM training)
  "velenpublicwebcrawler",

  // Misc. AI-related crawlers
  "ICCCrawler",
  "ISSCyberRiskCrawler",
  "AwarioBot",
  "AwarioRssBot",
  "AwarioSmartBot",
  "magpie-crawler",
  "Meltwater",
  "Kangaroo Bot",
  "aiHitBot",

  // Generic scraping frameworks — default-deny so any unattributed scrape
  // identifies itself as something else (which then can be added here).
  "Scrapy",
  "Diffbot",
];

/*
 * Training crawlers of the major model makers, allowed onto public pages under the same rules as
 * Googlebot (owner's decision, Dec 2026). A model only names a site from memory if the site was
 * in its training data, so blocking these kept Pathology Bites out of answers to "free pathology
 * education websites". The question bank sits behind login and /api/ stays disallowed, so this
 * opens the public pages only. Each is named, not left to "*", so the policy is explicit and a
 * reviewer can see it. Cloudflare's AI Crawl Control blocks these at the edge independently.
 */
const AI_TRAINING_BOTS: readonly string[] = [
  "GPTBot", // OpenAI
  "ClaudeBot", // Anthropic
  "Claude-Web", // Anthropic, legacy
  "anthropic-ai", // Anthropic, legacy
  "Google-Extended", // Gemini training and grounding (not Google Search)
  "Applebot-Extended", // Apple Intelligence
  "Meta-ExternalAgent", // Meta Llama
  "meta-externalagent",
  "Amazonbot", // Amazon Nova / Alexa
  "CCBot", // Common Crawl, the seed of most open model training sets
];

/*
 * Crawlers that skip the "*" group and read only a group naming them, so they get their own copy
 * of its rules rather than a full block:
 * - AdsBot-Google checks ad landing pages. Blocked from "/", Google Ads disapproves any ad that
 *   points at the site.
 * - facebookexternalhit draws link previews on Facebook, Messenger and Instagram. Meta's AI
 *   crawlers (Meta-ExternalAgent, FacebookBot) stay blocked above.
 */
const PREVIEW_AND_ADS_BOTS: readonly string[] = ["AdsBot-Google", "facebookexternalhit"];

/*
 * AI search crawlers are deliberately NOT in the list above, so the site can
 * appear and be cited in AI search results: OAI-SearchBot (ChatGPT search),
 * PerplexityBot and Claude-SearchBot. They index for search, not training,
 * and follow the same "*" rules as Googlebot (auth, admin and API blocked).
 */

export default function robots(): MetadataRoute.Robots {
  const rawBaseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pathologybites.com";
  // Trim whitespace + trailing slash so `${baseUrl}/sitemap.xml` cannot produce
  // a wrapped or doubled URL (Vercel env vars sometimes carry trailing newlines).
  const baseUrl = rawBaseUrl.trim().replace(/\/+$/, "");

  // De-dupe in case an entry is listed twice across categories.
  const uniqueBots = Array.from(new Set(AI_AND_SCRAPER_BOTS));

  const disallow = [
    // Protected areas (require auth)
    "/api/",
    "/admin/",
    "/dashboard/",

    // Auth flow pages (no SEO value)
    "/auth-error",
    "/check-email",
    "/email-already-verified",
    "/email-verified",
    "/forgot-password",
    "/reset-password",
    "/reset-success",
    "/verify-email",

    // Technical paths. /_next/ stays crawlable: it holds the fonts, CSS
    // and JS Google needs to render pages (Search Console flagged it).
    "/debug/",
    "/private/",
    "/temp/",
    "/draft/",
    "/maintenance",
  ];

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },

      // Same rules, named, for crawlers that ignore "*" (see PREVIEW_AND_ADS_BOTS).
      ...PREVIEW_AND_ADS_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow })),

      // Training crawlers get the public pages (see AI_TRAINING_BOTS).
      ...AI_TRAINING_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow })),

      // Block AI fetchers, scrapers and data resellers from the entire site.
      ...uniqueBots.map((userAgent) => ({ userAgent, disallow: "/" })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
