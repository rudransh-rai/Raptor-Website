import type { Metadata } from "next";
import { ProcessSection } from "@/components/ProcessSection";

export const metadata: Metadata = {
  title: "Process | Raptor Technologies",
  description:
    "How Raptor Technologies delivers intelligent systems, from discovery to optimization.",
};

export default function ProcessPage() {
  return <ProcessSection />;
}
