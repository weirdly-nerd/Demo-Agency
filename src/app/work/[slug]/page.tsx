import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IndexCard, IndexCardContent, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Lettering } from "@/components/ui/lettering";
import { Paper } from "@/components/ui/paper";
import { WORK_ITEMS } from "@/lib/site-data";
import { BrandFooter } from "@/components/brand-footer";

export function generateStaticParams() {
  return WORK_ITEMS.map((w) => ({ slug: w.slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = WORK_ITEMS.findIndex((w) => w.slug === slug);
  if (idx === -1) notFound();
  const item = WORK_ITEMS[idx];
  const next = WORK_ITEMS[(idx + 1) % WORK_ITEMS.length];

  return (
    <div className="flex flex-col gap-10">
      <section>
        <Button asChild variant="ghost" size="sm" className="mb-4">
          <Link href="/work">
            <Icon name="arrow-left" />
            All Work
          </Link>
        </Button>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="lemon">{item.category}</Badge>
          <Badge tone="sky">{item.status}</Badge>
        </div>
        <Lettering as="h1" size="lg" tone="marker" wobble={0.35} seed={`cs-${item.slug}`} className="mt-3 text-left">
          {item.title}
        </Lettering>
        <p className="mt-2 font-mono text-xs text-ink-muted">{item.industry}</p>
        <p className="mt-4 max-w-2xl text-base/7 text-ink-soft">{item.description}</p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <IndexCard seed={`cs-ch-${item.slug}`}>
          <IndexCardHeader>
            <IndexCardTitle>Business Challenge</IndexCardTitle>
          </IndexCardHeader>
          <IndexCardContent className="text-sm/6 text-ink-soft">{item.challenge}</IndexCardContent>
        </IndexCard>
        <IndexCard seed={`cs-ob-${item.slug}`}>
          <IndexCardHeader>
            <IndexCardTitle>Objectives</IndexCardTitle>
          </IndexCardHeader>
          <IndexCardContent>
            <ul className="space-y-2 text-sm/6 text-ink-soft">
              {item.objectives.map((o) => (
                <li key={o} className="flex items-start gap-2">
                  <Icon name="check" size={14} className="mt-1 shrink-0" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </IndexCardContent>
        </IndexCard>
      </div>

      <Paper stock="slip" tilt={false} seed={`cs-ap-${item.slug}`} className="p-6 sm:p-8 space-y-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">Approach &amp; Architecture</p>
          <p className="mt-2 text-sm/6 text-ink-soft sm:text-base/7">{item.approach}</p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">Outcome Note</p>
          <p className="mt-2 text-sm/6 text-ink-soft">{item.outcome}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {item.stack.map((t) => (
            <Badge key={t} tone="sky">{t}</Badge>
          ))}
        </div>
      </Paper>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-ink/20 pt-6">
        <Button asChild size="sm">
          <Link href="/contact">Start a similar project</Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link href={`/work/${next.slug}`}>
            Next: {next.title}
            <Icon name="arrow-right" />
          </Link>
        </Button>
      </div>

      <BrandFooter />
    </div>
  );
}
