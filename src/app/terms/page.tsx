import { Lettering } from "@/components/ui/lettering";
import { Paper } from "@/components/ui/paper";
import { BrandFooter } from "@/components/brand-footer";

export default function TermsPage() {
  return (
    <div className="flex flex-col gap-10">
      <Lettering as="h1" size="lg" tone="sky" wobble={0.3} seed="terms-h1" className="text-left">
        Terms &amp; Conditions
      </Lettering>
      <Paper stock="slip" tilt={false} seed="terms-body" className="p-6 sm:p-8 space-y-4 text-sm/6 text-ink-soft">
        <p>All content, case study concepts, and design specifications on this site are provided for informational purposes by The Brand Concept.</p>
        <p>Project deliverables, timelines, intellectual property ownership, and payment terms are governed by signed project agreements.</p>
      </Paper>
      <BrandFooter />
    </div>
  );
}
