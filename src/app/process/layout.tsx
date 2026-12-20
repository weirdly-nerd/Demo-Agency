import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Process",
  description:
    "Discover, Strategize, Design, Develop, and Deliver — how The Brand Concept turns ambitious ideas into production software.",
};

export default function ProcessLayout({ children }: { children: React.ReactNode }) {
  return children;
}
