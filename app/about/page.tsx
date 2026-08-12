import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";

export const metadata: Metadata = {
  title: "About Us | Raptor Technologies",
  description:
    "Raptor Technologies builds intelligent systems designed to perform across industries.",
};

export default function AboutPage() {
  return <AboutSection />;
}
