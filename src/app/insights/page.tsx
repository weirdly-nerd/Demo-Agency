import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { IndexCard, IndexCardContent, IndexCardFooter, IndexCardHeader, IndexCardTitle } from "@/components/ui/index-card";
import { Lettering } from "@/components/ui/lettering";
import { INSIGHTS } from "@/lib/site-data";
import { BrandFooter } from "@/components/brand-footer";

export default function InsightsPage() {
  return (
    <div className="flex flex-col gap-12">
      <section>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">Insights</p>
        <Lettering as="h1" size="lg" tone="sky" wobble={0.35} seed="ins-h1" className="mt-3 text-left">
          Thoughts, ideas, and things worth exploring.
        </Lettering>
        <p className="mt-4 max-w-2xl text-base/7 text-ink-soft">
          Notes on engineering, design systems, AI workflows, and building durable digital products.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        {INSIGHTS.map((post) => (
          <IndexCard key={post.slug} seed={`in-list-${post.slug}`} className="flex flex-col justify-between">
            <IndexCardHeader className="flex-col items-start gap-2">
              <Badge tone="lemon">{post.category}</Badge>
              <IndexCardTitle className="w-full text-lg leading-snug break-normal">{post.title}</IndexCardTitle>
              <p className="font-mono text-[11px] text-ink-muted">
                {post.date} · {post.readingTime}
              </p>
            </IndexCardHeader>
            <IndexCardContent className="text-sm/6 text-ink-soft">
              {post.description}
            </IndexCardContent>
            <IndexCardFooter>
              <Button asChild variant="outline" size="sm">
                <Link href={`/insights/${post.slug}`}>
                  Read article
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
