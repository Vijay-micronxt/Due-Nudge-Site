import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button, Card, Section, SectionHeading, StatusBadge } from "../components/ui";
import {
  HomeProcessSteps,
  WhyTeamsSwitch,
} from "../components/HowItWorksSections";
import {
  ClosingCTA,
  HomeFAQ,
  ReportsPreview,
  TestimonialsAndResults,
} from "../components/HomeEndSections";
import {
  AutomationSafety,
  WhatsAppSpotlight,
} from "../components/WhatsAppSections";

const FeatureTabs = lazy(() => import("../components/FeatureTabs"));

function LazyFeatureTabs() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-[64rem] lg:min-h-[52rem]" ref={containerRef}>
      {shouldLoad && (
        <Suspense
          fallback={
            <div
              aria-label="Loading features"
              className="min-h-[64rem] lg:min-h-[52rem]"
              role="status"
            />
          }
        >
          <FeatureTabs />
        </Suspense>
      )}
    </div>
  );
}

const reminders = [
  { stage: "Due today", channel: "WhatsApp" },
  { stage: "Overdue 7", channel: "Email" },
  { stage: "Final notice", channel: "WhatsApp" },
];

function ApprovalQueue() {
  return (
    <Card
      aria-label="Sample approval queue"
      className="overflow-hidden p-0 hover:shadow-none"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-6">
        <div>
          <h2 className="text-lg font-semibold text-ink">Approval queue</h2>
          <p className="mt-1 text-sm text-secondary">3 reminders to review</p>
        </div>
        <span className="whitespace-nowrap rounded bg-blue-50 px-3 py-1 text-xs font-semibold text-brand">
          Sample data
        </span>
      </div>
      <ul className="divide-y divide-line">
        {reminders.map(({ stage, channel }) => {
          const ChannelIcon = channel === "WhatsApp" ? MessageCircle : Mail;

          return (
            <li
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:px-6"
              key={stage}
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">
                  [Customer name]
                </p>
                <p className="mt-1 text-sm font-medium text-ink">₹[Amount]</p>
              </div>
              <span className="inline-flex items-center gap-2 text-xs text-secondary">
                <ChannelIcon aria-hidden="true" className="size-4 text-brand" />
                <span className="sr-only">Channel: </span>
                {channel}
              </span>
              <div className="col-span-2 flex items-center justify-between gap-3 sm:col-span-1 sm:justify-end">
                <span
                  className={`rounded px-2.5 py-1 text-xs font-medium ${
                    stage === "Due today"
                      ? "bg-amber-50 text-amber-800"
                      : "bg-grey text-secondary"
                  }`}
                >
                  {stage}
                </span>
                <span className="inline-flex min-h-9 items-center rounded border border-brand px-3 text-xs font-semibold text-brand">
                  Approve
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="border-t border-line bg-grey px-5 py-3 text-xs text-secondary sm:px-6">
        Customer names and amounts are placeholders.
      </div>
    </Card>
  );
}

function Hero() {
  return (
    <Section className="py-14 sm:py-20 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.04fr] lg:gap-16">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand">
            Accounts receivable, with less chasing
          </p>
          <h1 className="max-w-xl text-3xl font-semibold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Get paid on time, without the awkward follow-ups.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
            Due Nudge reads your invoices from your accounting system every morning and
            sends the right reminder on WhatsApp or email — with your approval, your
            wording and your numbers.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button className="w-full sm:w-auto" to="/demo">
              Book a demo
            </Button>
            <Button
              className="w-full sm:w-auto"
              to="/how-it-works"
              variant="secondary"
            >
              See how it works
            </Button>
          </div>
        </div>
        <div className="min-w-0">
          <ApprovalQueue />
        </div>
      </div>
    </Section>
  );
}

function IntegrationStrip() {
  const integrations = [
    { name: "ERPNext", status: "Available" as const },
    { name: "Tally", status: "Coming soon" as const },
    { name: "Busy", status: "Coming soon" as const },
    { name: "Zoho Books", status: "Coming soon" as const },
    { name: "Odoo", status: "Coming soon" as const },
    { name: "Custom ERP", status: "Coming soon" as const },
  ];

  return (
    <Section className="py-14 sm:py-16" variant="grey">
      <div className="flex flex-col gap-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            className="!mb-0"
            title="Works with your accounting system"
          />
          <Link
            className="mb-1 inline-flex min-h-11 items-center self-start text-sm font-semibold text-brand hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:self-auto"
            to="/integrations"
          >
            See integrations <span aria-hidden="true" className="ml-1">→</span>
          </Link>
        </div>
        <ul className="flex flex-wrap gap-3" aria-label="Accounting integrations">
          {integrations.map(({ name, status }) => (
            <li
              className="flex min-h-12 items-center gap-3 rounded border border-line bg-white px-4 py-2"
              key={name}
            >
              <span className="text-sm font-semibold text-ink">{name}</span>
              <StatusBadge status={status} />
            </li>
          ))}
        </ul>
        <p className="border-t border-line pt-5 text-sm text-secondary">
          WhatsApp Business API <span aria-hidden="true">·</span> Razorpay{" "}
          <span aria-hidden="true">·</span> Paytm <span aria-hidden="true">·</span> Mswipe
        </p>
        {/* Customer logos (add real ones later) */}
      </div>
    </Section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntegrationStrip />
      <WhyTeamsSwitch />
      <HomeProcessSteps />
      <LazyFeatureTabs />
      <WhatsAppSpotlight />
      <AutomationSafety />
      <ReportsPreview />
      <TestimonialsAndResults />
      <HomeFAQ />
      <ClosingCTA />
    </>
  );
}
