import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about The Brand Concept — our philosophy, engineering standards, core values, and approach to building digital products.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
