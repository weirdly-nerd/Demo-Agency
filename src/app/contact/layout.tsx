import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with The Brand Concept. Share your idea, scope, budget, and timeline.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
