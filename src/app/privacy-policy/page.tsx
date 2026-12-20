import { Lettering } from "@/components/ui/lettering";
import { Paper } from "@/components/ui/paper";
import { BrandFooter } from "@/components/brand-footer";

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col gap-10">
      <Lettering as="h1" size="lg" tone="sky" wobble={0.3} seed="priv-h1" className="text-left">
        Privacy Policy
      </Lettering>
      <Paper stock="slip" tilt={false} seed="priv-body" className="p-6 sm:p-8 space-y-4 text-sm/6 text-ink-soft">
        <p>The Brand Concept respects your privacy. Information submitted through our inquiry form is used solely to review and respond to your project request.</p>
        <p>We do not sell or share personal contact details with third parties. To request deletion of an inquiry, email hello@thebrandconcept.studio.</p>
      </Paper>
      <BrandFooter />
    </div>
  );
}
