"use client";

import Link from "next/link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IndexCard, IndexCardContent, IndexCardFooter, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Lettering } from "@/components/ui/lettering";
import { Paper } from "@/components/ui/paper";
import { Separator } from "@/components/ui/separator";
import { ENGAGEMENT_MODELS, FAQS, SERVICES } from "@/lib/site-data";
import { BrandFooter } from "@/components/brand-footer";

export default function ServicesPage() {
  return (
    <div className="flex flex-col gap-14">
      <section>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">Services</p>
        <Lettering as="h1" size="lg" tone="marker" wobble={0.35} seed="services-h1" className="mt-3 text-left">
          Digital solutions for ambitious businesses.
        </Lettering>
        <p className="mt-4 max-w-2xl text-base/7 text-ink-soft">
          From first concept to production launch, The Brand Concept pairs creative design with reliable software engineering.
        </p>
      </section>

      <div className="flex flex-col gap-6">
        {SERVICES.map((svc) => (
          <Paper key={svc.slug} stock="slip" tilt={false} seed={`svc-p-${svc.slug}`} className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="lemon">{svc.number}</Badge>
              <h2 className="text-2xl font-bold text-ink">{svc.title}</h2>
            </div>
            <p className="mt-3 max-w-3xl text-sm/6 text-ink-soft sm:text-base/7">{svc.overview}</p>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">Capabilities</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {svc.capabilities.map((c) => (
                    <Badge key={c} tone="sky">{c}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">Deliverables</p>
                <ul className="mt-2 space-y-1 text-sm text-ink-soft">
                  {svc.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <Icon name="check" size={14} className="mt-1 shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-6">
              <Button asChild size="sm">
                <Link href={`/services/${svc.slug}`}>
                  Explore {svc.shortTitle}
                  <Icon name="arrow-right" />
                </Link>
              </Button>
            </div>
          </Paper>
        ))}
      </div>

      <Separator variant="stitched" />

      <section>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">Engagement Models</p>
        <Lettering as="h2" size="md" tone="sky" wobble={0.3} seed="eng-h2" className="mt-3 text-left">
          Ways to work together.
        </Lettering>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ENGAGEMENT_MODELS.map((m) => (
            <IndexCard key={m.name} seed={`eng-${m.name}`} className="flex flex-col justify-between">
              <IndexCardHeader>
                <IndexCardTitle>{m.name}</IndexCardTitle>
                <p className="text-sm text-ink-muted">{m.subtitle}</p>
              </IndexCardHeader>
              <IndexCardContent>
                <ul className="space-y-2 text-sm text-ink-soft">
                  {m.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <Icon name="check" size={14} className="mt-1 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </IndexCardContent>
              <IndexCardFooter>
                <Button asChild size="sm" variant="outline" className="w-full">
                  <Link href="/contact">{m.cta}</Link>
                </Button>
              </IndexCardFooter>
            </IndexCard>
          ))}
        </div>
      </section>

      <Separator variant="stitched" />

      <section>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">FAQs</p>
        <Lettering as="h2" size="md" tone="grass" wobble={0.3} seed="faq-svc" className="mt-3 text-left">
          Questions, answered.
        </Lettering>
        <Accordion type="single" collapsible className="mt-6 w-full">
          {FAQS.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <BrandFooter />
    </div>
  );
}
