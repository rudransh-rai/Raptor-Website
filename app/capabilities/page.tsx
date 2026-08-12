import type { Metadata } from "next";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";

export const metadata: Metadata = {
  title: "Capabilities | Raptor Technologies",
  description:
    "Raptor Technologies' core capabilities — AI systems, automation and agents, data infrastructure, IoT and edge systems, analytics and intelligence, and cloud infrastructure.",
};

export default function CapabilitiesPage() {
  return <CapabilitiesSection />;
}
