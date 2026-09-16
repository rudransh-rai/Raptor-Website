import type { Metadata } from "next";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";

const title = "Capabilities";
const description =
  "Raptor Technologies' core capabilities — AI systems, automation and agents, data infrastructure, IoT and edge systems, analytics and intelligence, and cloud infrastructure.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/capabilities" },
  openGraph: { title, description, url: "/capabilities" },
  twitter: { title, description },
};

export default function CapabilitiesPage() {
  return <CapabilitiesSection headingLevel="h1" />;
}
