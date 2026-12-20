import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = "https://weirdly-nerd.github.io/Demo-Agency";

const STATIC_ROUTES = [
  "/",
  "/services/",
  "/services/web-development/",
  "/services/app-development/",
  "/services/dashboard-development/",
  "/services/custom-software/",
  "/services/saas-development/",
  "/work/",
  "/work/paper-press-editorial/",
  "/work/ops-ledger-command/",
  "/work/fieldnote-companion/",
  "/work/relay-automation-core/",
  "/about/",
  "/process/",
  "/insights/",
  "/insights/purpose-before-pixels/",
  "/insights/token-driven-design-systems/",
  "/insights/practical-ai-workflows/",
  "/contact/",
  "/privacy-policy/",
  "/terms/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.split("/").length <= 3 ? 0.8 : 0.6,
  }));
}
