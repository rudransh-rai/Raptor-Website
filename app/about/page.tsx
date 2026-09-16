import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";

const title = "About Us";
const description =
  "Raptor Technologies builds intelligent systems designed to perform across industries.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about" },
  twitter: { title, description },
};

export default function AboutPage() {
  return <AboutSection />;
}
