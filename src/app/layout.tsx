import type { Metadata } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import { InkProvider } from "@/lib/ink/react";
import { PrinterShell } from "@/components/printer-shell";
import { Telemetry } from "@/components/telemetry";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
  preload: false,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://weirdly-nerd.github.io/Demo-Agency"),
  title: {
    default: "The Brand Concept — Digital Creative & Engineering Agency",
    template: "%s | The Brand Concept",
  },
  description:
    "Turning ideas into digital experiences worth remembering. Websites, mobile applications, dashboards, custom software, SaaS, and AI automation.",
  openGraph: {
    type: "website",
    siteName: "The Brand Concept",
    title: "The Brand Concept — Digital Creative & Engineering Agency",
    description:
      "Turning ideas into digital experiences worth remembering. Websites, mobile applications, dashboards, custom software, SaaS, and AI automation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Brand Concept — Digital Creative & Engineering Agency",
    description:
      "Turning ideas into digital experiences worth remembering. Websites, mobile applications, dashboards, custom software, SaaS, and AI automation.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <Telemetry />
        <InkProvider>
          <PrinterShell>{children}</PrinterShell>
        </InkProvider>
      </body>
    </html>
  );
}
