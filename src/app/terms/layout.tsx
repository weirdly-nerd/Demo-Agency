import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions governing use of The Brand Concept website.",
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
