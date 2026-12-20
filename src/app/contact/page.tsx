"use client";

import * as React from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lettering } from "@/components/ui/lettering";
import { Paper } from "@/components/ui/paper";
import { Textarea } from "@/components/ui/textarea";
import { BRAND } from "@/lib/site-data";
import { BrandFooter } from "@/components/brand-footer";

const PROJECT_TYPES = [
  "Website",
  "Mobile Application",
  "Dashboard",
  "SaaS Product",
  "Custom Software",
  "AI Integration",
  "Other",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = React.useState(false);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [projectType, setProjectType] = React.useState("Website");
  const [budget, setBudget] = React.useState("");
  const [timeline, setTimeline] = React.useState("");
  const [description, setDescription] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !description.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col gap-12">
      <section>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">Contact</p>
        <Lettering as="h1" size="lg" tone="marker" wobble={0.35} seed="contact-h1" className="mt-3 text-left">
          Let&apos;s build something worth it.
        </Lettering>
        <p className="mt-4 max-w-2xl text-base/7 text-ink-soft">
          Tell us about your idea, your business, and what you&apos;re looking to achieve.
        </p>
      </section>

      <Paper stock="slip" tilt={false} seed="contact-form-sheet" className="p-6 sm:p-10">
        {submitted ? (
          <Alert role="status" aria-live="polite">
            <Icon name="check" size={18} />
            <AlertTitle>Inquiry received</AlertTitle>
            <AlertDescription>
              Your idea is on our radar. We&apos;ll review your project and get back to you.
            </AlertDescription>
            <div className="mt-4">
              <Button variant="outline" size="sm" onClick={() => setSubmitted(false)}>
                Send another inquiry
              </Button>
            </div>
          </Alert>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="company">Company Name (optional)</Label>
                <Input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company or studio"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="projectType">Project Type</Label>
                <select
                  id="projectType"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="h-10 rounded-md border border-border bg-paper px-3 text-sm text-ink"
                >
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="budget">Estimated Budget</Label>
                <Input
                  id="budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g. Flexible / TBD"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="timeline">Expected Timeline</Label>
                <Input
                  id="timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  placeholder="e.g. 6–8 weeks"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="desc">Project Description *</Label>
              <Textarea
                id="desc"
                required
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Share your goals, key features, and anything else helpful."
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <Button type="submit" size="lg">
                Send Inquiry
                <Icon name="arrow-right" />
              </Button>
              <p className="font-mono text-xs text-ink-muted">
                Direct: <a href={`mailto:${BRAND.email}`} className="underline">{BRAND.email}</a>
              </p>
            </div>
          </form>
        )}
      </Paper>

      <BrandFooter />
    </div>
  );
}
