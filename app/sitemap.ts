import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

// Static, hand-maintained list of public, indexable routes — this project has
// no CMS/database backing dynamic pages, so there is nothing to generate here.
const ROUTES = [
  "/",
  "/about",
  "/capabilities",
  "/industries",
  "/process",
  "/privacy-policy",
  "/terms",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
  }));
}
