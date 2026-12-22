import {
  BadgeCheck,
  BarChart3,
  CircleDollarSign,
  ClipboardCheck,
  MessageCircle,
  PlugZap,
  Reply,
  Timer,
} from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FeatureMockup } from "../components/FeatureTabs";
import { ReportsDashboard } from "../components/HomeEndSections";
import { Card, Section } from "../components/ui";
import { integrationGroups } from "../config/site";

const featureGroups = [
  {
    id: "automated-reminders",
    title: "Automated reminders",
    promise: "Find the right invoices to follow up on each day.",
    icon: Timer,
    mockup: "finds-who-to-chase",
    bullets: [
      "Daily scan of unpaid invoices.",
      "Reminder stages from pre-due to final notice.",
      "Rules for each customer group.",
      "Instalment-aware reminders.",
      "Credit notes and advances subtracted before asking.",
    ],
  },
  {
    id: "whatsapp-email",
    title: "WhatsApp & email",
    promise: "Reach customers through approved, familiar channels.",
    icon: MessageCircle,
    mockup: "reaches-them",
    bullets: [
      "WhatsApp with Meta-approved templates.",
      "Statement PDF attached.",
      "Email when WhatsApp isn't possible.",
      "Delivery and read receipts.",
    ],
  },
  {
    id: "payment-links",
    title: "Payment links",
    promise: "Turn every reminder into a clear, secure route to payment.",
    icon: CircleDollarSign,
    mockup: "makes-paying-easy",
    bullets: [
      "Pay-by-link in every reminder, with the exact amount due.",
      "One secure link per invoice for Razorpay, Paytm or Mswipe.",
      "UPI, cards, net banking and supported wallets, based on the gateway.",
      "Amount and credit updates applied before the link is sent.",
      "Gateway-confirmed payments posted once to the ERP.",
      "Old links close after settlement or when the amount changes.",
    ],
  },
  {
    id: "replies-promises",
    title: "Replies & promises",
    promise: "Keep customer replies visible and pause chasing on disputes.",
    icon: Reply,
    mockup: "understands-replies",
    bullets: [
      "Recognizes replies like “paid yesterday” and “wrong amount”.",
      "Tracks promises to pay.",
      "Pauses chasing on disputes.",
      "Keeps reply context alongside the reminder.",
    ],
  },
  {
    id: "approvals-control",
    title: "Approvals & control",
    promise: "Choose the right level of automation for each team.",
    icon: ClipboardCheck,
    mockup: "keeps-you-in-control",
    bullets: [
      "Approval queue for reminders.",
      "Manual, Semi-auto or Autopilot modes.",
      "Dry-run rehearsal before sending.",
      "One-click stop all sending.",
      "Full audit trail.",
    ],
  },
  {
    id: "reports",
    title: "Reports",
    promise: "See collection progress and where follow-ups are working.",
    icon: BarChart3,
    mockup: "reports",
    bullets: [
      "Total due and collected this month.",
      "Aging across 0–30, 31–60, 61–90 and 90+ days.",
      "Reminder effectiveness by stage and channel.",
      "Payer ratings.",
      "Early risk alerts.",
    ],
  },
  {
    id: "integrations",
    title: "Integrations",
    promise: "Use your accounting system as the source of truth.",
    icon: PlugZap,
    mockup: "integrations",
    bullets: [
      "Enterprise ERP: Microsoft Dynamics 365, Oracle NetSuite, Sage, SAP Business One and Odoo.",
      "Accounting systems: Zoho Books, Tally, Busy and ERPNext.",
      "Custom or in-house ERP connections via API or scheduled export.",
      "Reads customers, invoices and payments from your system.",
    ],
  },
] as const;

const featureAnchorAliases: Record<string, string> = {
  "automated-reminders": "reminders",
  "payment-links": "payments",
  "replies-promises": "replies",
};

function FeatureDetailsMockup({ kind }: { kind: string }) {
  if (kind !== "reports" && kind !== "integrations") {
    return <FeatureMockup featureId={kind} />;
  }

  if (kind === "reports") {
    return <ReportsDashboard />;
  }

  return (
    <Card aria-label="Integrations mock-up" className="bg-white">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-semibold text-ink">ERP connections</h3>
      </div>
      <div className="space-y-4">
        {integrationGroups.map(({ title, systems }) => (
          <div key={title}>
            <p className="mb-1 text-xs font-semibold text-ink">{title}</p>
            <p className="text-xs leading-relaxed text-secondary">
              {systems.map(({ name }) => name).join(" · ")}
              {title === "Custom / in-house ERP" && " · API or scheduled export"}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default function FeaturesPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
    });
  }, [hash]);

  return (
    <>
      <Section className="pb-8 sm:pb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
          Features
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          Tools for every step of collections
        </h1>
        <p className="mt-4 max-w-2xl text-secondary">
          Find overdue invoices, send thoughtful reminders and keep payments in
          sync with your accounting system.
        </p>
      </Section>
      {featureGroups.map(
        ({ id, title, promise, icon: Icon, mockup, bullets }, index) => (
          <Section
            className="relative scroll-mt-20"
            id={id}
            key={id}
            variant={index % 2 === 1 ? "grey" : "white"}
          >
            {featureAnchorAliases[id] && (
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 scroll-mt-20"
                id={featureAnchorAliases[id]}
              />
            )}
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="mb-5 flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded bg-blue-50 text-brand">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="text-sm font-semibold text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="text-2xl font-semibold leading-tight text-ink sm:text-3xl">
                  {title}
                </h2>
                <p className="mt-3 text-secondary">{promise}</p>
                <ul className="mt-5 space-y-3">
                  {bullets.map((bullet) => (
                    <li className="flex gap-3 text-sm text-secondary" key={bullet}>
                      <BadgeCheck
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-brand"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <FeatureDetailsMockup kind={mockup} />
              </div>
            </div>
          </Section>
        ),
      )}
      <Section variant="grey">
        <Card className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex rounded bg-blue-50 px-3 py-1 text-xs font-semibold text-brand">
              Language support
            </span>
            <h2 className="mt-4 text-xl font-semibold text-ink">
              Reminders in your customers&apos; language
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-secondary">
              Hindi, Tamil, Kannada, Telugu, Arabic, French, Spanish, German and
              Portuguese.
            </p>
          </div>
        </Card>
      </Section>
    </>
  );
}
