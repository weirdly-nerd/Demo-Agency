"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Paper } from "@/components/ui/paper";
import { Separator } from "@/components/ui/separator";
import { Stamp } from "@/components/ui/stamp";
import { BRAND, NAV_LINKS, SERVICES } from "@/lib/site-data";

export function BrandFooter() {
  return (
    <div className="mt-16 pt-6">
      <Paper
        as="footer"
        stock="kraft"
        edge={{ top: "torn" }}
        tilt={false}
        seed="tbc-footer-01"
        className="w-full px-6 pt-12 pb-8 sm:px-10"
      >
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-[0.16em] uppercase text-ink"
            >
              {BRAND.name}
            </Link>
            <p className="mt-3 max-w-xs text-sm/6 text-ink-soft">
              {BRAND.tagline}
            </p>
            <div className="mt-5">
              <Stamp
                shape="round"
                text="built right"
                ring="THE BRAND CONCEPT * EST 2026 *"
                ink="ink-you"
                size={96}
                tilt={-8}
                seed="tbc-footer-stamp"
                label="Stamp: The Brand Concept"
              />
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              Navigation
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-ink">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="underline-offset-4 hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/process" className="underline-offset-4 hover:underline">
                  Process
                </Link>
              </li>
              <li>
                <Link href="/contact" className="underline-offset-4 hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              Services
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-ink">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-mono text-xs text-ink-soft">
              <a href={`mailto:${BRAND.email}`} className="hover:underline">
                {BRAND.email}
              </a>
            </p>
          </div>
        </div>

        <Separator variant="stitched" className="my-8" />

        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-ink">
          <div className="flex flex-col gap-1">
            <p>&copy; 2026 {BRAND.name}. All rights reserved.</p>
            <p className="font-mono text-[11px] opacity-75">{BRAND.closing}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/privacy-policy" className="underline underline-offset-4">
              Privacy Policy
            </Link>
            <Link href="/terms" className="underline underline-offset-4">
              Terms
            </Link>
            <Badge tone="grass">All systems normal</Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <Icon name="arrow-up" size={14} />
              Top
            </Button>
          </div>
        </div>
      </Paper>
    </div>
  );
}
