"use client";

import * as React from "react";
import Link from "next/link";
import { Annotate } from "@/components/ui/annotate";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  IndexCard,
  IndexCardContent,
  IndexCardFooter,
  IndexCardHeader,
  IndexCardTitle,
} from "@/components/ui/index-card";
import { Icon } from "@/components/ui/icon";
import { Lettering } from "@/components/ui/lettering";
import { Marquee, MarqueeItem } from "@/components/ui/marquee";
import { Paper } from "@/components/ui/paper";
import { Separator } from "@/components/ui/separator";
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note";
import {
  Ticket,
  TicketBody,
  TicketDescription,
  TicketNumber,
  TicketStub,
} from "@/components/ui/ticket";
import { Mascot } from "@/components/ui/mascot";
import { Sticker } from "@/components/ui/sticker";
import {
  BRAND,
  INSIGHTS,
  PILLARS,
  PRINCIPLES,
  PROCESS_STAGES,
  SERVICES,
  TECH_ECOSYSTEM,
  WORK_ITEMS,
} from "@/lib/site-data";
import { BrandFooter } from "@/components/brand-footer";

export default function HomePage() {
  const [paused, setPaused] = React.useState(false);

  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      {/* SECTION 01 — HERO (renders at full opacity immediately for crisp 3D print capture) */}
      <section className="relative pt-1">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              Digital Creative &amp; Engineering Agency
            </p>
            <Lettering
              as="h1"
              size="lg"
              tone="marker"
              wobble={0.35}
              seed="tbc-hero-title"
              className="mt-4 text-left leading-[1.05]"
              style={{ fontFamily: "var(--font-exile), var(--font-script)" }}
            >
              We turn ideas into digital experiences.
            </Lettering>
            <p className="mt-5 max-w-xl text-base/7 text-ink-soft sm:text-lg/8">
              From ambitious ideas to powerful digital products, we bring{" "}
              <Annotate type="underline" kind="wavy" color="blue" seed="hero-u1">
                strategy, design, and engineering
              </Annotate>{" "}
              together to build things that{" "}
              <Annotate type="highlight" color="yellow" seed="hero-h1">
                matter
              </Annotate>
              .
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/work">
                  Explore Our Work
                  <Icon name="arrow-right" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">
                  Start a Project
                </Link>
              </Button>
            </div>
          </div>

          {/* Looseleaf IndexCard + StickyNote (kept cleanly inside paper bounds on mobile) */}
          <div className="flex w-full min-w-0 flex-col gap-4 px-1">
            <IndexCard seed="hero-card" className="w-full min-w-0">
              <IndexCardHeader className="flex-col items-start gap-1">
                <IndexCardTitle className="font-mono text-xs uppercase tracking-[0.12em]">
                  Studio Spec Sheet
                </IndexCardTitle>
              </IndexCardHeader>
              <IndexCardContent className="space-y-2 text-sm text-ink-soft">
                <p>Websites · Apps · Dashboards · Custom Software · SaaS · AI</p>
                <p className="font-mono text-xs text-ink-muted">
                  &ldquo;{BRAND.tagline}&rdquo;
                </p>
              </IndexCardContent>
              <IndexCardFooter className="flex flex-wrap items-center justify-between gap-2">
                <Badge tone="sky">Next.js + TS</Badge>
                <Badge tone="lemon">Scroll to print</Badge>
              </IndexCardFooter>
            </IndexCard>

            <StickyNote
              color="yellow"
              tilt={0}
              seed="hero-note"
              className="w-full max-w-none"
            >
              <StickyNoteTitle className="font-mono text-xs uppercase tracking-[0.08em]">
                Scroll Feed Active
              </StickyNoteTitle>
              <StickyNoteContent className="text-xs leading-5">
                Every section prints live from the thermal outlet using
                Looseleaf UI components directly.
              </StickyNoteContent>
            </StickyNote>
          </div>
        </div>
      </section>

      <Separator variant="stitched" />

      {/* SECTION 02 — BRAND INTRODUCTION */}
      <section className="min-w-0">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
          02 — Introduction
        </p>
        <Lettering
          as="h2"
          size="md"
          tone="sky"
          wobble={0.3}
          seed="tbc-intro-h2"
          className="mt-3 text-left"
        >
          Great ideas deserve exceptional execution.
        </Lettering>
        <p className="mt-4 max-w-2xl text-base/7 text-ink-soft sm:text-lg/8">
          We combine creative thinking, thoughtful design, and strong engineering to
          transform business challenges into meaningful digital experiences.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {PILLARS.map((p) => (
            <IndexCard key={p.num} seed={`pillar-${p.num}`} className="w-full min-w-0">
              <IndexCardHeader className="flex-col items-start gap-1">
                <span className="font-mono text-xs text-ink-muted">{p.num}</span>
                <IndexCardTitle className="w-full whitespace-normal overflow-visible text-base sm:text-lg leading-tight break-normal">
                  {p.title}
                </IndexCardTitle>
              </IndexCardHeader>
              <IndexCardContent className="text-sm/6 text-ink-soft">
                {p.body}
              </IndexCardContent>
            </IndexCard>
          ))}
        </div>
      </section>

      <Separator variant="stitched" />

      {/* SECTION 03 — WHAT WE DO */}
      <section className="min-w-0">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
          03 — What We Do
        </p>
        <Lettering
          as="h2"
          size="md"
          tone="marker"
          wobble={0.3}
          seed="tbc-services-h2"
          className="mt-3 text-left"
        >
          Everything you need to build your digital presence.
        </Lettering>

        <div className="mt-8 flex flex-col gap-6">
          {SERVICES.slice(0, 4).map((svc) => (
            <Paper
              key={svc.slug}
              stock="slip"
              tilt={false}
              seed={`svc-${svc.slug}`}
              className="w-full min-w-0 p-5 sm:p-8"
            >
              <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge tone="lemon">{svc.number}</Badge>
                    <h3 className="text-xl font-bold text-ink sm:text-2xl break-normal">
                      {svc.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm/6 text-ink-soft sm:text-base/7">
                    {svc.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {svc.capabilities.map((cap) => (
                      <Badge key={cap} tone="sky">
                        {cap}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-6">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/services/${svc.slug}`}>
                        Explore Service
                        <Icon name="arrow-right" />
                      </Link>
                    </Button>
                  </div>
                </div>

                <IndexCard seed={`svc-vis-${svc.slug}`} className="w-full min-w-0">
                  <IndexCardHeader className="flex-col items-start gap-1">
                    <IndexCardTitle className="font-mono text-[11px] uppercase tracking-[0.12em]">
                      {svc.visual} preview
                    </IndexCardTitle>
                  </IndexCardHeader>
                  <IndexCardContent className="space-y-2 font-mono text-xs text-ink-soft">
                    {svc.deliverables.slice(0, 3).map((d) => (
                      <div key={d} className="flex items-start gap-2">
                        <Icon name="check" size={14} className="mt-0.5 shrink-0" />
                        <span className="break-words">{d}</span>
                      </div>
                    ))}
                  </IndexCardContent>
                </IndexCard>
              </div>
            </Paper>
          ))}
        </div>
      </section>

      <Separator variant="stitched" />

      {/* SECTION 04 — SELECTED WORK */}
      <section className="min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              04 — Selected Work
            </p>
            <Lettering
              as="h2"
              size="md"
              tone="grass"
              wobble={0.3}
              seed="tbc-work-h2"
              className="mt-3 text-left"
            >
              Selected work. Thoughtfully built.
            </Lettering>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/work">
              All Work
              <Icon name="arrow-right" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {WORK_ITEMS.map((item) => (
            <IndexCard key={item.slug} seed={`work-${item.slug}`} className="flex w-full min-w-0 flex-col justify-between">
              <IndexCardHeader className="flex-col items-start gap-2">
                <div className="flex w-full flex-wrap items-center justify-between gap-2">
                  <Badge tone="lemon">{item.category}</Badge>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {item.status}
                  </span>
                </div>
                <IndexCardTitle className="w-full text-xl leading-snug break-normal">
                  {item.title}
                </IndexCardTitle>
                <p className="font-mono text-xs text-ink-muted">{item.industry}</p>
              </IndexCardHeader>
              <IndexCardContent className="text-sm/6 text-ink-soft">
                <p>{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <Badge key={tech} tone="sky">
                      {tech}
                    </Badge>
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
      </section>

      <Separator variant="stitched" />

      {/* SECTION 05 — WHY THE BRAND CONCEPT */}
      <section className="min-w-0">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
          05 — Principles
        </p>
        <Lettering
          as="h2"
          size="md"
          tone="sky"
          wobble={0.3}
          seed="tbc-principles-h2"
          className="mt-3 text-left"
        >
          More than just getting things built.
        </Lettering>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 px-1">
          {PRINCIPLES.map((p) => (
            <StickyNote
              key={p.num}
              color={p.num === "01" || p.num === "04" ? "yellow" : "blue"}
              tilt={0}
              seed={`prin-${p.num}`}
              className="w-full max-w-none min-w-0"
            >
              <p className="font-mono text-xs text-ink-muted">{p.num}</p>
              <StickyNoteTitle className="mt-1 text-base leading-snug break-normal sm:text-lg">
                {p.title}
              </StickyNoteTitle>
              <StickyNoteContent className="text-sm/6">{p.body}</StickyNoteContent>
            </StickyNote>
          ))}
        </div>
      </section>

      <Separator variant="stitched" />

      {/* SECTION 06 — OUR PROCESS */}
      <section className="min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              06 — Our Process
            </p>
            <Lettering
              as="h2"
              size="md"
              tone="marker"
              wobble={0.3}
              seed="tbc-process-h2"
              className="mt-3 text-left"
            >
              From an idea to something real.
            </Lettering>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/process">
              Explore Process
              <Icon name="arrow-right" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STAGES.map((stage) => (
            <Paper key={stage.num} stock="index-card" tilt={false} seed={`proc-${stage.num}`} className="w-full min-w-0 p-4">
              <p className="font-mono text-xs font-semibold text-ink-muted">{stage.num}</p>
              <h3 className="mt-1 text-base font-bold text-ink break-normal">{stage.title}</h3>
              <p className="mt-2 text-xs/5 text-ink-soft">{stage.description}</p>
            </Paper>
          ))}
        </div>
      </section>

      <Separator variant="stitched" />

      {/* SECTION 07 — TECHNOLOGY ECOSYSTEM */}
      <section className="min-w-0">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
          07 — Technology Ecosystem
        </p>
        <Lettering
          as="h2"
          size="md"
          tone="grass"
          wobble={0.3}
          seed="tbc-tech-h2"
          className="mt-3 text-left"
        >
          Built with the right technology.
        </Lettering>

        <div className="mt-6">
          <Marquee
            label="Technologies used by The Brand Concept"
            tape="washi-stripes"
            color="tangerine"
            speed={42}
            paused={paused}
            onPausedChange={setPaused}
            seed="tbc-tech-marquee"
          >
            {TECH_ECOSYSTEM.flatMap((g) => g.items).map((tech) => (
              <MarqueeItem key={tech}>
                <span className="px-4 font-mono text-sm font-semibold text-ink">
                  {tech}
                </span>
              </MarqueeItem>
            ))}
          </Marquee>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_ECOSYSTEM.map((group) => (
            <IndexCard key={group.category} seed={`tech-${group.category}`} className="w-full min-w-0">
              <IndexCardHeader className="flex-col items-start gap-1">
                <IndexCardTitle className="text-sm font-bold break-normal">
                  {group.category}
                </IndexCardTitle>
              </IndexCardHeader>
              <IndexCardContent className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <Badge key={item} tone="sky">
                    {item}
                  </Badge>
                ))}
              </IndexCardContent>
            </IndexCard>
          ))}
        </div>
      </section>

      <Separator variant="stitched" />

      {/* SECTION 09 — INSIGHTS PREVIEW */}
      <section className="min-w-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              09 — Insights
            </p>
            <Lettering
              as="h2"
              size="md"
              tone="sky"
              wobble={0.3}
              seed="tbc-insights-h2"
              className="mt-3 text-left"
            >
              Thoughts, ideas, and things worth exploring.
            </Lettering>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/insights">
              Explore All Insights
              <Icon name="arrow-right" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {INSIGHTS.map((post) => (
            <IndexCard key={post.slug} seed={`ins-${post.slug}`} className="flex w-full min-w-0 flex-col justify-between">
              <IndexCardHeader className="flex-col items-start gap-2">
                <Badge tone="lemon">{post.category}</Badge>
                <IndexCardTitle className="w-full text-lg leading-snug break-normal">
                  {post.title}
                </IndexCardTitle>
              </IndexCardHeader>
              <IndexCardContent className="text-sm/6 text-ink-soft">
                {post.description}
              </IndexCardContent>
              <IndexCardFooter className="flex items-center justify-between font-mono text-[11px] text-ink-muted">
                <span>{post.readingTime}</span>
                <Link href={`/insights/${post.slug}`} className="underline underline-offset-4 text-ink">
                  Read
                </Link>
              </IndexCardFooter>
            </IndexCard>
          ))}
        </div>
      </section>

      {/* SECTION 10 — FINAL CTA (Looseleaf Ticket Block) */}
      <section className="relative pt-4">
        <div className="relative mx-auto max-w-4xl">
          <Ticket stock="index-card" stubWidth={92} seed="tbc-cta-ticket" className="w-full max-w-none">
            <TicketBody className="gap-3 px-5 py-7 sm:px-10 sm:py-10">
              <TicketDescription>Start your build</TicketDescription>
              <Lettering
                as="h2"
                size="md"
                tone="marker"
                wobble={0.35}
                seed="tbc-cta-title"
                className="text-start"
              >
                Have an idea worth building?
              </Lettering>
              <p className="max-w-lg text-base/7 text-ink-soft">
                Let&apos;s turn your next big idea into something meaningful.
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <Link href="/contact">
                    Start a Project
                    <Icon name="arrow-right" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <Link href="/contact">Get in Touch</Link>
                </Button>
              </div>
            </TicketBody>
            <TicketStub className="gap-1">
              <Mascot pose="celebrate" size={68} />
              <TicketNumber>TBC-001</TicketNumber>
            </TicketStub>
          </Ticket>
          <Sticker
            name="party-popper"
            size={56}
            rotate={-12}
            className="pointer-events-none absolute -start-4 -top-7 hidden sm:block"
          />
        </div>
      </section>

      {/* SECTION 11 — FOOTER */}
      <BrandFooter />
    </div>
  );
}
