import {
  ArrowUpRight,
  BadgeCheck,
  CheckCheck,
  CircleDollarSign,
  Clock3,
  FileText,
  MessageCircle,
  PauseCircle,
  ShieldCheck,
  StopCircle,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  Card,
  IconBadge,
  SampleDataLabel,
  Section,
  SectionHeading,
} from "./ui";

type Feature = {
  id: string;
  title: string;
  icon: LucideIcon;
  bullets: string[];
};

const features: Feature[] = [
  {
    id: "finds-who-to-chase",
    title: "Finds who to chase",
    icon: Clock3,
    bullets: [
      "Daily scan of unpaid invoices.",
      "Reminder stages from pre-due to final notice.",
      "Rules for each customer group.",
      "Instalment-aware reminders.",
      "Credit notes and advances subtracted before asking.",
    ],
  },
  {
    id: "reaches-them",
    title: "Reaches them where they read",
    icon: MessageCircle,
    bullets: [
      "WhatsApp with Meta-approved templates.",
      "Statement PDF attached.",
      "Email when WhatsApp isn't possible.",
      "Delivery and read receipts.",
    ],
  },
  {
    id: "makes-paying-easy",
    title: "Makes paying easy",
    icon: CircleDollarSign,
    bullets: [
      "Pay-now link per invoice.",
      "Balance re-checked right before sending.",
      "Thank-you message after payment.",
    ],
  },
  {
    id: "understands-replies",
    title: "Understands replies",
    icon: MessageCircle,
    bullets: [
      "Reads replies like “paid yesterday”, “will pay Friday” and “wrong amount”.",
      "Tracks promises to pay.",
      "Pauses chasing on disputes.",
    ],
  },
  {
    id: "keeps-you-in-control",
    title: "Keeps you in control",
    icon: ShieldCheck,
    bullets: [
      "Approval queue for your team.",
      "Manual, Semi-auto or Autopilot modes.",
      "Dry-run rehearsal before sending.",
      "One-click stop all sending.",
      "Full audit trail.",
    ],
  },
];

export function FeatureMockup({ featureId }: { featureId: string }) {
  if (featureId === "finds-who-to-chase") {
    return (
      <div
        aria-label="Invoice aging list mock-up"
        className="rounded border border-line bg-white p-4 sm:p-5"
        role="group"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-ink">Invoice aging</h3>
          <SampleDataLabel />
        </div>
        <div className="space-y-3">
          {[
            {
              customer: "Northwind Distribution Ltd",
              amount: "£18,420.00",
              stage: "Overdue 7",
              style: "bg-red-50 text-red-700",
            },
            {
              customer: "Al Noor Building Supplies LLC",
              amount: "AED 64,750.00",
              stage: "Due today",
              style: "bg-amber-50 text-amber-800",
            },
            {
              customer: "Sri Lakshmi Traders",
              amount: "₹4,56,000.00",
              stage: "Overdue 15",
              style: "bg-red-50 text-red-700",
            },
          ].map(({ customer, amount, stage, style }) => (
            <div
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-b border-line pb-3 last:border-0 last:pb-0"
              key={customer}
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-ink">{customer}</p>
                <p className="mt-1 text-xs text-secondary">{amount}</p>
              </div>
              <span className={`rounded px-2 py-1 text-[11px] font-medium ${style}`}>
                {stage}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (featureId === "reaches-them") {
    return (
      <div
        aria-label="Reminder message mock-up"
        className="rounded border border-line bg-grey p-4 sm:p-5"
        role="group"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink">
            <MessageCircle aria-hidden="true" className="size-4 text-brand" />
            WhatsApp
          </div>
          <SampleDataLabel />
        </div>
        <div className="max-w-[18rem] rounded border border-line bg-white p-4">
          <p className="text-sm leading-relaxed text-ink">
            Dear Al Noor Building Supplies, a friendly reminder that 2 invoices
            totalling AED 64,750.00 fall due today (INV-2026-1184, INV-2026-1191).
            If payment is already arranged, please ignore this message.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded bg-grey px-2 py-1 text-xs text-secondary">
              <FileText aria-hidden="true" className="size-3.5" />
              Statement.pdf
            </span>
            <span className="inline-flex min-h-8 items-center rounded bg-brand px-3 text-xs font-semibold text-white">
              Pay now
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-green">
              <CheckCheck aria-hidden="true" className="size-4" />
              Delivered · Read
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (featureId === "makes-paying-easy") {
    return (
      <Card aria-label="Pay page mock-up" className="mx-auto w-full max-w-sm">
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <IconBadge>
              <CircleDollarSign aria-hidden="true" />
            </IconBadge>
            <div>
              <p className="text-sm font-semibold text-ink">Brightline Retail GmbH</p>
              <p className="text-xs text-secondary">Invoice INV-2026-0877</p>
            </div>
          </div>
          <SampleDataLabel />
        </div>
        <p className="text-xs text-secondary">Balance due</p>
        <p className="mt-1 text-2xl font-semibold text-ink">€9,860.50</p>
        <p className="mt-4 flex items-center gap-2 text-xs text-secondary">
          <BadgeCheck aria-hidden="true" className="size-4 text-green" />
          Balance checked before sending
        </p>
        <span className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded bg-brand px-4 text-sm font-semibold text-white">
          Pay securely
          <ArrowUpRight aria-hidden="true" className="ml-2 size-4" />
        </span>
      </Card>
    );
  }

  if (featureId === "understands-replies") {
    return (
      <div
        aria-label="Customer reply mock-up"
        className="rounded border border-line bg-grey p-4 sm:p-5"
        role="group"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-ink">
            <MessageCircle aria-hidden="true" className="size-4 text-brand" />
            Customer reply
          </div>
          <SampleDataLabel />
        </div>
        <div className="ml-auto max-w-[18rem] rounded border border-line bg-white p-4">
          <p className="text-sm text-ink">“We&apos;ll transfer on Friday”</p>
          <p className="mt-3 inline-flex items-center gap-2 rounded bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-brand">
            <Clock3 aria-hidden="true" className="size-3.5" />
            Promise to pay · Fri 19 Dec
          </p>
        </div>
        <p className="mt-4 flex items-center gap-2 text-xs text-secondary">
          <PauseCircle aria-hidden="true" className="size-4 text-amber" />
          Disputes pause reminders
        </p>
      </div>
    );
  }

  return (
    <Card aria-label="Reminder control mock-up" className="bg-white">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-ink">Sending mode</h3>
        <div className="flex items-center gap-2">
          <SampleDataLabel />
          <span className="rounded bg-blue-50 px-2 py-1 text-xs font-medium text-brand">
            Semi-auto
          </span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-xs text-secondary">
        {["Manual", "Semi-auto", "Autopilot"].map((mode) => (
          <span
            className={`rounded border px-2 py-2 ${
              mode === "Semi-auto"
                ? "border-brand bg-blue-50 font-semibold text-brand"
                : "border-line"
            }`}
            key={mode}
          >
            {mode}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="inline-flex items-center gap-2 text-xs text-secondary">
          <ShieldCheck aria-hidden="true" className="size-4 text-green" />
          Dry run available
        </span>
        <span className="inline-flex min-h-10 items-center justify-center gap-2 rounded bg-red-700 px-3 text-xs font-semibold text-white">
          <StopCircle aria-hidden="true" className="size-4" />
          Stop all sending
        </span>
      </div>
    </Card>
  );
}

export default function FeatureTabs() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">(
    "horizontal",
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const updateOrientation = () =>
      setOrientation(mediaQuery.matches ? "vertical" : "horizontal");

    updateOrientation();
    mediaQuery.addEventListener("change", updateOrientation);
    return () => mediaQuery.removeEventListener("change", updateOrientation);
  }, []);

  function selectTab(index: number) {
    setSelectedIndex(index);
    tabRefs.current[index]?.focus();
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | undefined;

    if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = features.length - 1;
    } else if (
      (orientation === "horizontal" && event.key === "ArrowRight") ||
      (orientation === "vertical" && event.key === "ArrowDown")
    ) {
      nextIndex = (index + 1) % features.length;
    } else if (
      (orientation === "horizontal" && event.key === "ArrowLeft") ||
      (orientation === "vertical" && event.key === "ArrowUp")
    ) {
      nextIndex = (index - 1 + features.length) % features.length;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      selectTab(nextIndex);
    }
  }

  return (
    <Section>
      <SectionHeading
        eyebrow="Features"
        title="Collections that stay in your control"
        subtitle="From finding overdue invoices to understanding customer replies, keep every step connected."
      />
      <div className="grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
        <div className="-mx-5 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:m-0 lg:overflow-visible lg:px-0">
          <div
            aria-label="Due Nudge features"
            aria-orientation={orientation}
            className="flex w-max gap-2 lg:w-full lg:flex-col"
            role="tablist"
          >
            {features.map(({ id, title, icon: Icon }, index) => {
              const selected = index === selectedIndex;

              return (
                <button
                  aria-controls={`feature-panel-${id}`}
                  aria-selected={selected}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded border px-3 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:w-full lg:justify-start lg:px-4 lg:whitespace-normal ${
                    selected
                      ? "border-brand bg-blue-50 text-brand"
                      : "border-line bg-white text-secondary hover:border-brand hover:text-brand"
                  }`}
                  id={`feature-tab-${id}`}
                  key={id}
                  onClick={() => setSelectedIndex(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  role="tab"
                  tabIndex={selected ? 0 : -1}
                  type="button"
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0" />
                  {title}
                </button>
              );
            })}
          </div>
        </div>
        <div className="min-w-0">
          {features.map((feature, index) => {
            const selected = index === selectedIndex;

            return (
              <div
                aria-labelledby={`feature-tab-${feature.id}`}
                className="grid gap-6 rounded border border-line bg-white p-5 sm:p-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-8 lg:p-8"
                hidden={!selected}
                id={`feature-panel-${feature.id}`}
                key={feature.id}
                role="tabpanel"
                tabIndex={0}
              >
                <ul className="space-y-3">
                  {feature.bullets.map((bullet) => (
                    <li className="flex gap-3 text-sm text-secondary" key={bullet}>
                      <BadgeCheck
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-brand"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <FeatureMockup featureId={feature.id} />
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
