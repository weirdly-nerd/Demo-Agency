import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, mobile applications, dashboards, custom software engineering, and SaaS product development by The Brand Concept.",
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
