import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Lettering } from "@/components/ui/lettering";
import { Paper } from "@/components/ui/paper";
import { PROCESS_STAGES } from "@/lib/site-data";
import { BrandFooter } from "@/components/brand-footer";

export default function ProcessPage() {
  return (
    <div className="flex flex-col gap-12">
      <section>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">Process</p>
        <Lettering as="h1" size="lg" tone="marker" wobble={0.35} seed="proc-h1" className="mt-3 text-left">
          Great products aren&apos;t accidents. They&apos;re engineered.
        </Lettering>
        <p className="mt-4 max-w-2xl text-base/7 text-ink-soft">
          Every engagement moves through five transparent stages with clear deliverables and
          feedback checkpoints.
        </p>
      </section>

      <div className="flex flex-col gap-5">
        {PROCESS_STAGES.map((stage) => (
          <Paper key={stage.num} stock="slip" tilt={false} seed={`pg-proc-${stage.num}`} className="p-6 sm:p-8">
            <div className="grid gap-4 md:grid-cols-[0.6fr_1.4fr] md:items-start">
              <div>
                <Badge tone="lemon">{stage.num}</Badge>
                <h2 className="mt-2 text-2xl font-bold text-ink">{stage.title}</h2>
              </div>
              <div>
                <p className="text-base/7 text-ink-soft">{stage.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {stage.deliverables.map((d) => (
                    <Badge key={d} tone="sky">{d}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </Paper>
        ))}
      </div>

      <div>
        <Button asChild size="lg">
          <Link href="/contact">
            Kick Off Discovery
            <Icon name="arrow-right" />
          </Link>
        </Button>
      </div>

      <BrandFooter />
    </div>
  );
}
