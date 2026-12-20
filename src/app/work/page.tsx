"use client";

import * as React from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IndexCard, IndexCardContent, IndexCardFooter, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Lettering } from "@/components/ui/lettering";
import { WORK_ITEMS } from "@/lib/site-data";
import { BrandFooter } from "@/components/brand-footer";

const CATEGORIES = ["All", "Websites", "Applications", "Dashboards", "SaaS", "Experimental"] as const;

export default function WorkPage() {
  const [selected, setSelected] = React.useState<string>("All");
  const filtered =
    selected === "All"
      ? WORK_ITEMS
      : WORK_ITEMS.filter((w) => w.category === selected || (selected === "Experimental" && w.status.includes("Experimental")));

  return (
    <div className="flex flex-col gap-12">
      <section>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">Portfolio</p>
        <Lettering as="h1" size="lg" tone="grass" wobble={0.35} seed="work-h1" className="mt-3 text-left">
          Good work speaks for itself.
        </Lettering>
        <p className="mt-4 max-w-2xl text-base/7 text-ink-soft">
          Selected concepts and architectural blueprints clearly labeled until client case studies are published.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              variant={selected === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setSelected(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((item) => (
          <IndexCard key={item.slug} seed={`wp-${item.slug}`} className="flex flex-col justify-between">
            <IndexCardHeader className="flex-col items-start gap-2">
              <div className="flex w-full flex-wrap items-center justify-between gap-2">
                <Badge tone="lemon">{item.category}</Badge>
                <span className="font-mono text-[11px] text-ink-muted">{item.status}</span>
              </div>
              <IndexCardTitle className="w-full text-xl leading-snug break-normal">{item.title}</IndexCardTitle>
              <p className="font-mono text-xs text-ink-muted">{item.industry}</p>
            </IndexCardHeader>
            <IndexCardContent className="text-sm/6 text-ink-soft">
              <p>{item.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.stack.map((s) => (
                  <Badge key={s} tone="sky">{s}</Badge>
                ))}
              </div>
            </IndexCardContent>
            <IndexCardFooter>
              <Button asChild size="sm" variant="outline">
                <Link href={`/work/${item.slug}`}>
                  View Case Study
                  <Icon name="arrow-right" />
                </Link>
              </Button>
            </IndexCardFooter>
          </IndexCard>
        ))}
      </div>

      <BrandFooter />
    </div>
  );
}
