import type { Metadata } from "next";
import { Exile, Manrope, JetBrains_Mono } from "next/font/google";
import { InkProvider } from "@/lib/ink/react";
import { PrinterShell } from "@/components/printer-shell";
import "./globals.css";

const exile = Exile({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-exile",
  adjustFontFallback: false,
  display: "swap",
  preload: false,
});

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
  title: "The Brand Concept — Digital Creative & Engineering Agency",
  description:
    "Turning ideas into digital experiences worth remembering. Websites, mobile applications, dashboards, custom software, SaaS, and AI automation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${exile.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <InkProvider>
          <PrinterShell>{children}</PrinterShell>
        </InkProvider>
      </body>
    </html>
  );
}
