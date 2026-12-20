import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IndexCard, IndexCardContent, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Lettering } from "@/components/ui/lettering";
import { Paper } from "@/components/ui/paper";
import { StickyNote, StickyNoteContent, StickyNoteTitle } from "@/components/ui/sticky-note";
import { BrandFooter } from "@/components/brand-footer";

const VALUES = [
  "Curiosity",
  "Creativity",
  "Precision",
  "Ownership",
  "Transparency",
  "Continuous Learning",
];

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-12">
      <section>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">About</p>
        <Lettering as="h1" size="lg" tone="sky" wobble={0.35} seed="about-h1" className="mt-3 text-left">
          Creativity meets engineering.
        </Lettering>
        <p className="mt-4 max-w-2xl text-base/7 text-ink-soft sm:text-lg/8">
          We are The Brand Concept, a digital creative and engineering agency focused on
          turning ideas into useful, thoughtful, and impactful digital products.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <Paper stock="slip" tilt={false} seed="about-story" className="p-6 sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">Our Story</p>
          <p className="mt-3 text-sm/6 text-ink-soft sm:text-base/7">
            Great digital products rarely come from handing a design deck over a wall to a
            separate engineering vendor. The Brand Concept unites strategy, visual craft, and
            full-stack engineering inside one focused studio so every decision holds up in production.
          </p>
        </Paper>

        <StickyNote color="yellow" tilt={1} seed="about-phil">
          <StickyNoteTitle>Our Philosophy</StickyNoteTitle>
          <StickyNoteContent className="text-sm/6">
            "Turning ideas into digital experiences worth remembering." Purpose before pixels,
            maintainable architecture, and honest execution from kickoff to launch.
          </StickyNoteContent>
        </StickyNote>
      </div>

      <section>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">Core Values</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((val, i) => (
            <IndexCard key={val} seed={`val-${i}`}>
              <IndexCardHeader>
                <Badge tone="lemon">0{i + 1}</Badge>
                <IndexCardTitle className="mt-2">{val}</IndexCardTitle>
              </IndexCardHeader>
              <IndexCardContent className="text-xs/5 text-ink-soft">
                Applied across discovery, interface systems, code reviews, and launch support.
              </IndexCardContent>
            </IndexCard>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-ink/20 pt-8">
        <div>
          <h2 className="text-xl font-bold text-ink">Ready to build something thoughtful?</h2>
          <p className="text-sm text-ink-soft">Tell us about your idea and timeline.</p>
        </div>
        <Button asChild size="lg">
          <Link href="/contact">
            Start a Project
            <Icon name="arrow-right" />
          </Link>
        </Button>
      </section>

      <BrandFooter />
    </div>
  );
}
