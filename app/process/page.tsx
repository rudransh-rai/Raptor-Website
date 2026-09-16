import type { Metadata } from "next";
import { ProcessSection } from "@/components/ProcessSection";

const title = "Process";
const description =
  "How Raptor Technologies delivers intelligent systems, from discovery to optimization.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/process" },
  openGraph: { title, description, url: "/process" },
  twitter: { title, description },
};

export default function ProcessPage() {
  return <ProcessSection headingLevel="h1" />;
}
