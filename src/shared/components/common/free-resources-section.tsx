// src/shared/components/common/free-resources-section.tsx
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  Image as ImageIcon,
  Microscope,
  Search,
  Target,
} from "lucide-react";

// Crawlable list of what is free on the site, with a plain link to each tool. It is the
// homepage's main text for "free pathology education resources" style searches, and the
// internal links tell search engines which pages matter. Server component: no JS needed.
const RESOURCES = [
  {
    href: "/tools/virtual-slides",
    icon: Microscope,
    title: "Virtual slide library",
    text: "Search whole slide images from 10 public teaching collections and view them in your browser.",
  },
  {
    href: "/tools/images",
    icon: ImageIcon,
    title: "Pathology image library",
    text: "Histopathology, cytopathology and gross images for study and teaching.",
  },
  {
    href: "/signup",
    icon: ClipboardList,
    title: "Board review question bank",
    text: "Practice questions with detailed explanations, mapped to the ABPath content specifications.",
  },
  {
    href: "/tools/cell-quiz",
    icon: Target,
    title: "Cell identification quiz",
    text: "Train your eye on blood and bone marrow cells with quick image-based drills.",
  },
  {
    href: "/tools/ihc",
    icon: Search,
    title: "IHC panel builder",
    text: "Compare differential diagnoses and see which immunostains separate them, with references.",
  },
  {
    href: "/tools/abpath",
    icon: BookOpen,
    title: "ABPath content specifications",
    text: "Browse the American Board of Pathology content outline for AP and CP board review.",
  },
] as const;

export function FreeResourcesSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-4xl font-bold">Free pathology education resources</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Everything on Pathology Bites is free for medical students, pathology residents and
              practicing pathologists. No subscription, no premium tier, no trial that runs out.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESOURCES.map(({ href, icon: Icon, title, text }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group block h-full rounded-lg border bg-card p-6 transition-colors hover:border-primary/50"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-primary flex-shrink-0" />
                    <h3 className="font-semibold">{title}</h3>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Open
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
