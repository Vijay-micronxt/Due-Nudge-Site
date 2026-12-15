import {
  AlertOctagon,
  CheckCheck,
  FileText,
  ListChecks,
  MessageCircle,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  Card,
  IconBadge,
  SampleDataLabel,
  Section,
  SectionHeading,
} from "./ui";

const spotlightPoints = [
  "Meta-approved templates.",
  "Customers opt in and can reply STOP.",
  "Quiet hours and holidays respected.",
  "At most one reminder a day.",
];

const safetyCards = [
  {
    title: "Dry run",
    description: "Rehearse your reminders without sending them.",
    icon: CheckCheck,
  },
  {
    title: "Stop all sending",
    description: "Pause all outgoing reminders with one click.",
    icon: X,
  },
  {
    title: "Approval for large amounts",
    description: "Require a review before high-value reminders go out.",
    icon: UserCheck,
  },
  {
    title: "Never chases a paid invoice",
    description: "The balance is re-checked before every send.",
    icon: AlertOctagon,
  },
  {
    title: "Numbers from your system",
    description: "Amounts come from your accounting system, never from AI.",
    icon: ShieldCheck,
  },
  {
    title: "A full audit trail",
    description: "Every message is logged with who approved it.",
    icon: ListChecks,
  },
];

function ReminderPhone() {
  return (
    <div
      aria-label="Sample WhatsApp reminder phone mock-up"
      className="mx-auto w-full max-w-[19rem] rounded-[2rem] border-4 border-ink bg-white p-3"
      role="group"
    >
      <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-line" />
      <div className="rounded border border-line bg-grey p-3">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-ink">
          <span className="inline-flex size-7 items-center justify-center rounded-full bg-green-50 text-green">
            <MessageCircle aria-hidden="true" className="size-4" />
          </span>
          Due Nudge
        </div>
        <div className="rounded border border-line bg-white p-3">
          <div className="mb-2">
            <SampleDataLabel />
          </div>
          <p className="text-xs leading-relaxed text-ink">
            Dear Al Noor Building Supplies, a friendly reminder that 2 invoices
            totalling AED 64,750.00 fall due today (INV-2026-1184, INV-2026-1191).
            If payment is already arranged, please ignore this message.
          </p>
          <div className="mt-2 flex items-center justify-end gap-1 text-[10px] text-secondary">
            10:30 AM
            <CheckCheck aria-hidden="true" className="size-3.5 text-brand" />
          </div>
        </div>
        <span className="mt-3 inline-flex min-h-10 w-full items-center justify-center rounded bg-brand px-3 text-xs font-semibold text-white">
          Pay now
        </span>
        <span className="mt-2 inline-flex min-h-9 w-full items-center justify-center gap-2 rounded border border-line bg-white px-2 text-xs text-secondary">
          <FileText aria-hidden="true" className="size-4" />
          Statement.pdf
        </span>
      </div>
    </div>
  );
}
export function WhatsAppSpotlight({ extended = false }: { extended?: boolean }) {
  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <ReminderPhone />
        <div>
          <SectionHeading
            eyebrow="WhatsApp reminders"
            title="Reminders on the app your customers actually open"
            className="mb-5"
          />
          {extended && (
            <p className="mb-5 text-secondary">
              Send polite, consistent reminders using approved templates. Customers
              can opt in, reply to messages and ask not to be contacted.
            </p>
          )}
          <ul className="space-y-3">
            {spotlightPoints.map((point) => (
              <li className="flex items-start gap-3 text-sm text-secondary" key={point}>
                <CheckCheck
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-brand"
                />
                {point}
              </li>
            ))}
          </ul>
          {extended ? (
            <p className="mt-5 text-sm text-secondary">
              WhatsApp messages use the official WhatsApp Business API and approved
              message templates.
            </p>
          ) : (
            <Link
              className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-brand hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              to="/whatsapp"
            >
              Learn more <span aria-hidden="true" className="ml-1">→</span>
            </Link>
          )}
        </div>
      </div>
    </Section>
  );
}

export function AutomationSafety({ expanded = false }: { expanded?: boolean }) {
  return (
    <Section variant="grey">
      <SectionHeading
        eyebrow="Safety and control"
        title="Automation you can trust"
        subtitle={
          expanded
            ? "Keep people in control, protect customer preferences and verify each balance before a reminder goes out."
            : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {safetyCards.map(({ title, description, icon: Icon }) => (
          <Card className="h-full" key={title}>
            <IconBadge>
              <Icon aria-hidden="true" />
            </IconBadge>
            <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
            <p className="mt-2 text-sm text-secondary">{description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function TemplateSteps() {
  const steps = [
    "Create the template in WhatsApp Business.",
    "Meta reviews and approves the template.",
    "Due Nudge fills in names, amounts and dates from your accounting system.",
  ];

  return (
    <Section>
      <SectionHeading
        eyebrow="Approved templates"
        title="How templates work"
      />
      <ol className="grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <li className="flex gap-4" key={step}>
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-brand bg-white text-sm font-semibold text-brand">
              {index + 1}
            </span>
            <p className="pt-1 text-sm text-secondary">{step}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
