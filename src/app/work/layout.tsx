import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected websites, mobile applications, dashboards, SaaS products, and experimental digital systems built by The Brand Concept.",
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
