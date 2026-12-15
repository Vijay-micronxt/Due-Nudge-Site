import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Button,
  Card,
  SampleDataLabel,
  Section,
  SectionHeading,
} from "../components/ui";
import {
  connectorAvailabilityNote,
  integrationGroups,
} from "../config/site";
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
  {
    customer: "Northwind Distribution Ltd",
    amount: "£18,420.00",
    stage: "Overdue 7",
    channel: "Email",
  },
  {
    customer: "Al Noor Building Supplies LLC",
    amount: "AED 64,750.00",
    stage: "Due today",
    channel: "WhatsApp",
  },
  {
    customer: "Brightline Retail GmbH",
    amount: "€9,860.50",
    stage: "Final notice",
    channel: "Email",
  },
  {
    customer: "Sri Lakshmi Traders",
    amount: "₹4,56,000.00",
    stage: "Overdue 15",
    channel: "WhatsApp",
  },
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
          <p className="mt-1 text-sm text-secondary">4 reminders to review</p>
        </div>
        <SampleDataLabel />
      </div>
      <ul className="divide-y divide-line">
        {reminders.map(({ customer, amount, stage, channel }) => {
          const ChannelIcon = channel === "WhatsApp" ? MessageCircle : Mail;

          return (
            <li
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:px-6"
              key={stage}
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">{customer}</p>
                <p className="mt-1 text-sm font-medium text-ink">{amount}</p>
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
            Due Nudge reads your invoices from your ERP every morning and sends the
            right reminder on WhatsApp or email — with your approval, your wording and
            your numbers.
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
  return (
    <Section className="py-14 sm:py-16" variant="grey">
      <div className="flex flex-col gap-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            className="!mb-0"
            title="Connects with the ERP you already run"
          />
          <Link
            className="mb-1 inline-flex min-h-11 items-center self-start text-sm font-semibold text-brand hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:self-auto"
            to="/integrations"
          >
            See integrations <span aria-hidden="true" className="ml-1">→</span>
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {integrationGroups.map(({ title, systems }) => (
            <section aria-label={title} key={title}>
              <h3 className="mb-3 text-sm font-semibold text-ink">{title}</h3>
              {title === "Custom / in-house ERP" ? (
                <p className="rounded border border-line bg-white px-4 py-3 text-sm text-ink">
                  Via API or scheduled export
                </p>
              ) : (
                <ul className="flex flex-wrap gap-2">
                  {systems.map(({ name }) => (
                    <li
                      className="rounded border border-line bg-white px-3 py-2 text-sm font-medium text-ink"
                      key={name}
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <p className="border-t border-line pt-5 text-sm text-secondary">
          {connectorAvailabilityNote}
        </p>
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
