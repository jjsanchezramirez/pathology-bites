import { Metadata } from "next";
import { generateMetadata } from "@/shared/utils/seo";

export const metadata: Metadata = generateMetadata({
  title: "ABPath Content Specifications Viewer",
  description:
    "Browse the American Board of Pathology (ABPath) content specifications for anatomic and clinical pathology board review, organized by section and topic.",
  keywords: [
    "ABPath content specifications",
    "American Board of Pathology",
    "pathology board review",
    "anatomic pathology boards",
    "clinical pathology boards",
  ],
  url: "/tools/abpath",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
