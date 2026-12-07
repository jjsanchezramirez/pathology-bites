// src/shared/components/seo/structured-data.tsx
import { SITE_URL } from "@/shared/utils/seo";

interface StructuredDataProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

export function StructuredData({ data }: StructuredDataProps) {
  // Add safety check for data
  if (!data) {
    return null;
  }

  const jsonLd = Array.isArray(data) ? data : [data];

  // Additional safety check for array elements
  const safeJsonLd = jsonLd.filter((item) => item && typeof item === "object");

  if (safeJsonLd.length === 0) {
    return null;
  }

  // Emit a lone schema as an object, not a one-element array. Both are valid
  // JSON-LD, but consumers routinely read `parsed["@context"]` straight off the
  // parsed value — on an array that is `undefined`, and the usual next step
  // (`.toLowerCase()`) throws. Every block on the site was a single schema
  // wrapped in an array, so every structured-data reader that took the naive
  // path crashed on us. Arrays are still emitted when there really are several.
  const payload = safeJsonLd.length === 1 ? safeJsonLd[0] : safeJsonLd;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(payload, null, 0),
      }}
    />
  );
}

// Specific structured data components for common use cases
interface OrganizationSchemaProps {
  name?: string;
  url?: string;
  logo?: string;
  description?: string;
  sameAs?: string[];
}

export function OrganizationSchema({
  name = "Pathology Bites",
  url = SITE_URL,
  logo = "/images/logo.png",
  description = "Free pathology education for medical students, residents and pathologists: board review questions, virtual slides, an image library and diagnosis notes.",
  sameAs = [],
}: OrganizationSchemaProps) {
  // Ensure all required values are present
  if (!name || !url || !description) {
    return null;
  }

  const schema = {
    "@context": "https://schema.org",
    // EducationalOrganization is a subtype of Organization, so Google still reads the logo
    // and name from it, and it says what kind of site this is.
    "@type": "EducationalOrganization",
    name,
    url,
    logo: `${url}${logo}`,
    description,
    audience: {
      "@type": "EducationalAudience",
      educationalRole: ["medical student", "resident", "pathologist"],
    },
    sameAs: Array.isArray(sameAs) ? sameAs : [],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: "English",
    },
  };

  return <StructuredData data={schema} />;
}

interface EducationalOrganizationSchemaProps {
  name?: string;
  url?: string;
  description?: string;
}

export function EducationalOrganizationSchema({
  name = "Pathology Bites",
  url = SITE_URL,
  description = "Free pathology education platform providing comprehensive learning resources for medical students and professionals.",
}: EducationalOrganizationSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name,
    url,
    description,
    educationalCredentialAwarded: "Medical Education Resources",
    hasCredential: "Free Pathology Education Platform",
    audience: {
      "@type": "EducationalAudience",
      educationalRole: ["student", "medical student", "resident", "professional"],
    },
  };

  return <StructuredData data={schema} />;
}

interface WebsiteSchemaProps {
  name?: string;
  url?: string;
  description?: string;
  potentialAction?: unknown;
}

export function WebsiteSchema({
  name = "Pathology Bites",
  url = SITE_URL,
  description = "Free pathology education platform with practice questions and study materials.",
  potentialAction,
}: WebsiteSchemaProps) {
  // Ensure all required values are present
  if (!name || !url || !description) {
    return null;
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url,
    description,
    ...(potentialAction && typeof potentialAction === "object" && { potentialAction }),
  };

  return <StructuredData data={schema} />;
}

interface BreadcrumbSchemaProps {
  items: Array<{
    name: string;
    url: string;
  }>;
}

export function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
  const baseUrl = SITE_URL;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.url}`,
    })),
  };

  return <StructuredData data={schema} />;
}

interface QuestionSchemaProps {
  question: {
    title: string;
    text: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
    category?: string;
    difficulty?: string;
    dateCreated?: string;
    dateModified?: string;
  };
}

export function QuestionSchema({ question }: QuestionSchemaProps) {
  const {
    title,
    text,
    options,
    correctAnswer,
    explanation,
    category,
    difficulty,
    dateCreated,
    dateModified,
  } = question;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Question",
    name: title,
    text,
    acceptedAnswer: {
      "@type": "Answer",
      text: correctAnswer,
      explanation,
    },
    suggestedAnswer: options.map((option) => ({
      "@type": "Answer",
      text: option,
    })),
    about: {
      "@type": "Thing",
      name: category || "Pathology",
    },
    ...(difficulty && {
      difficulty: {
        "@type": "PropertyValue",
        name: "Difficulty",
        value: difficulty,
      },
    }),
    ...(dateCreated && { dateCreated }),
    ...(dateModified && { dateModified }),
    educationalLevel: "Medical Education",
    learningResourceType: "Practice Question",
  };

  return <StructuredData data={schema} />;
}

interface CourseSchemaProps {
  course: {
    name: string;
    description: string;
    provider: string;
    url: string;
    category: string;
    numberOfQuestions?: number;
    estimatedDuration?: string;
  };
}

export function CourseSchema({ course }: CourseSchemaProps) {
  const { name, description, provider, url, category, numberOfQuestions, estimatedDuration } =
    course;

  const baseUrl = SITE_URL;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    provider: {
      "@type": "Organization",
      name: provider,
    },
    url: `${baseUrl}${url}`,
    courseCode: category,
    educationalLevel: "Medical Education",
    teaches: category,
    ...(numberOfQuestions && {
      numberOfCredits: numberOfQuestions,
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "online",
        ...(estimatedDuration && { duration: estimatedDuration }),
      },
    }),
    isAccessibleForFree: true,
    inLanguage: "en",
  };

  return <StructuredData data={schema} />;
}

interface FAQSchemaProps {
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export function FAQSchema({ faqs }: FAQSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return <StructuredData data={schema} />;
}
