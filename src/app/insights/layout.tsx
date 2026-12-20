import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Articles and technical notes on engineering, design systems, web development, AI automation, and product strategy.",
};

export default function InsightsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
