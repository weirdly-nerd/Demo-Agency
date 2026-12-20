import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IndexCard, IndexCardContent, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Lettering } from "@/components/ui/lettering";
import { Paper } from "@/components/ui/paper";
import { Separator } from "@/components/ui/separator";
import { PROCESS_STAGES, SERVICES } from "@/lib/site-data";
import { BrandFooter } from "@/components/brand-footer";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="flex flex-col gap-12">
      <section>
        <Button asChild variant="ghost" size="sm" className="mb-4">
          <Link href="/services">
            <Icon name="arrow-left" />
            All Services
          </Link>
        </Button>
        <div className="flex items-center gap-3">
          <Badge tone="lemon">{service.number}</Badge>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            Service Spec
          </span>
        </div>
        <Lettering as="h1" size="lg" tone={service.tone} wobble={0.35} seed={`sd-${service.slug}`} className="mt-3 text-left">
          {service.title}
        </Lettering>
        <p className="mt-4 max-w-2xl text-base/7 text-ink-soft sm:text-lg/8">{service.overview}</p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <IndexCard seed={`sd-prob-${service.slug}`}>
          <IndexCardHeader>
            <IndexCardTitle>Problems We Solve</IndexCardTitle>
          </IndexCardHeader>
          <IndexCardContent>
            <ul className="space-y-2.5 text-sm/6 text-ink-soft">
              {service.problems.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <Icon name="arrow-right" size={14} className="mt-1 shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </IndexCardContent>
        </IndexCard>

        <IndexCard seed={`sd-del-${service.slug}`}>
          <IndexCardHeader>
            <IndexCardTitle>Deliverables</IndexCardTitle>
          </IndexCardHeader>
          <IndexCardContent>
            <ul className="space-y-2.5 text-sm/6 text-ink-soft">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2">
                  <Icon name="check" size={14} className="mt-1 shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </IndexCardContent>
        </IndexCard>
      </div>

      <Paper stock="slip" tilt={false} seed={`sd-cap-${service.slug}`} className="p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">Capabilities &amp; Stack</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {service.capabilities.map((c) => (
            <Badge key={c} tone="lemon">{c}</Badge>
          ))}
        </div>
        <Separator variant="stitched" className="my-6" />
        <div className="flex flex-wrap gap-2">
          {service.technologies.map((t) => (
            <Badge key={t} tone="sky">{t}</Badge>
          ))}
        </div>
      </Paper>

      <section>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">Process</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-5">
          {PROCESS_STAGES.map((st) => (
            <Paper key={st.num} stock="index-card" tilt={false} seed={`sd-pr-${st.num}`} className="p-3">
              <p className="font-mono text-[11px] text-ink-muted">{st.num}</p>
              <p className="mt-1 text-sm font-bold text-ink">{st.title}</p>
            </Paper>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link href="/contact">
            Start a {service.shortTitle} Project
            <Icon name="arrow-right" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/work">View Related Work</Link>
        </Button>
      </div>

      <BrandFooter />
    </div>
  );
}
