import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Lettering } from "@/components/ui/lettering";
import { Paper } from "@/components/ui/paper";
import { INSIGHTS } from "@/lib/site-data";
import { BrandFooter } from "@/components/brand-footer";

export function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHTS.find((i) => i.slug === slug);
  if (!article) notFound();

  return (
    <div className="flex flex-col gap-10">
      <section>
        <Button asChild variant="ghost" size="sm" className="mb-4">
          <Link href="/insights">
            <Icon name="arrow-left" />
            All Insights
          </Link>
        </Button>
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone="lemon">{article.category}</Badge>
          <span className="font-mono text-xs text-ink-muted">
            {article.date} · {article.readingTime} · {article.author}
          </span>
        </div>
        <Lettering as="h1" size="md" tone="marker" wobble={0.3} seed={`art-${article.slug}`} className="mt-4 text-left">
          {article.title}
        </Lettering>
        <p className="mt-4 max-w-2xl text-base/7 text-ink-soft">{article.description}</p>
      </section>

      <Paper stock="slip" tilt={false} seed={`art-body-${article.slug}`} className="p-6 sm:p-10 space-y-8">
        {article.sections.map((sec) => (
          <div key={sec.heading}>
            <h2 className="text-xl font-bold text-ink">{sec.heading}</h2>
            <p className="mt-2 text-base/7 text-ink-soft">{sec.body}</p>
          </div>
        ))}
      </Paper>

      <BrandFooter />
    </div>
  );
}
