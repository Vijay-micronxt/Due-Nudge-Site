import {
  ArrowRight,
  CalendarDays,
  CircleCheck,
  ClipboardCheck,
  CircleDollarSign,
  MessageCircle,
  PlugZap,
} from "lucide-react";
import {
  Card,
  IconBadge,
  Section,
  SectionHeading,
} from "./ui";
import { integrationGroups } from "../config/site";

export const processSteps = [
  {
    title: "Connect your ERP or accounting system",
    summary: "Choose the connection approach that fits your system.",
    description:
      "Connect through an available connector, API or scheduled export. Your ERP stays the source of truth while Due Nudge reads the customer, invoice, credit and payment data needed for collections. Connector availability is confirmed for your system, edition and region.",
  },
  {
    title: "Keep receivables up to date",
    summary: "A daily scan finds eligible invoices and refreshes what is due.",
    description:
      "Each day, Due Nudge scans unpaid invoices and applies recorded payments, credit notes, advances and instalments before preparing a follow-up. It checks the balance again just before sending, so a recently paid or changed invoice can be held back.",
  },
  {
    title: "Set your collection rules",
    summary: "Choose timing, customer groups, channels and approval mode.",
    description:
      "Configure reminder stages, customer-specific rules, WhatsApp or email, quiet hours and daily limits. Start in Manual mode, then enable Semi-auto or Autopilot only for the stages or customers you choose. Opt-outs and review rules remain in force.",
  },
  {
    title: "Reminders run on schedule",
    summary: "Messages are prepared, approved or sent according to your rules.",
    description:
      "Due Nudge fills approved templates with the current customer, invoice and amount details, then sends through the permitted channel at the configured stage. Manual mode puts each reminder in your team's queue; enabled Semi-auto or Autopilot rules can send eligible reminders without someone chasing invoice by invoice. Sensitive or disputed cases can be routed for review.",
  },
  {
    title:     "Customers pay or reply",
    summary: "Each reminder makes the next step clear for the customer.",
    description:
      "WhatsApp and email reminders can include a secure payment link for the exact outstanding amount, with one link per invoice through your configured Razorpay, Paytm or Mswipe account. Customers can also reply with a question, dispute or promise to pay; those cases pause the chase and return to your team.",
  },
  {
    title: "Payments are verified and chasing stops",
    summary: "Confirmed payments flow back to your books, not just a browser screen.",
    description:
      "Due Nudge checks payment status with the gateway, posts a Payment Entry to the ERP once and stops reminders when an invoice is settled. An hourly reconciliation catches missed gateway notifications, while the audit trail records gateway activity with secrets hidden.",
  },
] as const;

const homeProcessSteps = [
  {
    title: "Connect your books",
    summary: "Keep your ERP as the source of truth.",
  },
  {
    title: "Set the guardrails",
    summary: "Choose stages, channels and who approves.",
  },
  {
    title: "Let follow-ups run",
    summary: "Eligible reminders go out on your schedule.",
  },
  {
    title: "Close the loop",
    summary: "Verify payment, update the ERP and stop chasing.",
  },
] as const;

const switchOutcomes = [
  { problem: "Chasing eats your week", outcome: "Reminders run themselves" },
  { problem: "Customers ignore email", outcome: "Reach them on WhatsApp" },
  { problem: "Paid invoices still get chased", outcome: "Stops the moment they pay" },
];

const stepIcons = [
  PlugZap,
  CalendarDays,
  ClipboardCheck,
  CircleCheck,
  MessageCircle,
  CircleDollarSign,
];

function StepMockup({ index }: { index: number }) {
  if (index === 0) {
    return (
      <Card aria-label="ERP and accounting system connections" className="bg-white">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="font-semibold text-ink">Integration options</h3>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand">
            Confirm your setup
          </span>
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

  if (index === 1) {
    return <ReceivablesScanMockup />;
  }

  if (index === 2) {
    return (
      <Card aria-label="Collection policy example" className="bg-white">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-ink">Collection policy</p>
        </div>
        <div className="mt-4 space-y-3 border-y border-line py-4 text-sm">
          <PolicyRow label="Reminder stages" value="Pre-due → Due → Overdue" />
          <PolicyRow label="Channels" value="WhatsApp · Email" />
          <PolicyRow label="Approval mode" value="Manual by default" />
          <PolicyRow label="Quiet hours" value="Respected" />
        </div>
      </Card>
    );
  }

  if (index === 3) return <ScheduledReminderMockup />;
  if (index === 4) return <CustomerActionMockup />;
  return <PaymentReconciliationMockup />;
}

function PolicyRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-secondary">{label}</span>
      <span className="text-right font-medium text-ink">{value}</span>
    </div>
  );
}

function ReceivablesScanMockup() {
  return (
    <Card aria-label="Automated receivables scan example" className="bg-white">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold text-ink">Daily receivables scan</h3>
        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green">
          Complete
        </span>
      </div>
      <ul className="mt-5 space-y-3 text-sm">
        {[
          "Open invoices identified",
          "Payments and credits applied",
          "Eligible reminders prepared",
        ].map((item) => (
          <li className="flex items-center gap-3" key={item}>
            <CircleCheck aria-hidden="true" className="size-4 shrink-0 text-green" />
            <span className="text-secondary">{item}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 border-t border-line pt-4 text-xs text-secondary">
        Balance checked again before sending
      </p>
    </Card>
  );
}

function ScheduledReminderMockup() {
  return (
    <Card aria-label="Scheduled reminder automation example" className="bg-white">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold text-ink">Reminder schedule</h3>
        <span className="text-xs font-semibold text-brand">Rules applied</span>
      </div>
      <div className="mt-4 rounded border border-line p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-secondary">
          Due-date reminder · WhatsApp
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink">
          Hello Maya, a reminder that invoice INV-2048 is due today. Your secure
          payment link is included below.
        </p>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 text-xs">
        <span className="text-secondary">Approval mode: Semi-auto</span>
        <span className="font-semibold text-green">Eligible to send</span>
      </div>
    </Card>
  );
}

function CustomerActionMockup() {
  return (
    <Card aria-label="Customer payment and reply options example" className="bg-white">
      <h3 className="font-semibold text-ink">Customer options</h3>
      <div className="mt-4 rounded border border-line p-4">
        <p className="text-sm font-medium text-ink">Invoice INV-2048</p>
        <p className="mt-1 text-sm text-secondary">Outstanding balance · ₹24,500</p>
        <span className="mt-4 inline-flex rounded bg-brand px-4 py-2 text-xs font-semibold text-white">
          Pay securely
        </span>
      </div>
      <p className="mt-4 border-t border-line pt-4 text-xs text-secondary">
        Or reply with a question or payment date
      </p>
    </Card>
  );
}

function PaymentReconciliationMockup() {
  return (
    <Card aria-label="Verified ERP payment reconciliation example" className="bg-white">
      <h3 className="font-semibold text-ink">Payment reconciliation</h3>
      <ol className="mt-5 space-y-4">
        {[
          ["Gateway confirms payment", "Verified"],
          ["Payment Entry posted to ERP", "Posted once"],
          ["Further reminders", "Stopped"],
        ].map(([label, status]) => (
          <li className="flex items-center justify-between gap-4" key={label}>
            <span className="flex items-center gap-3 text-sm text-secondary">
              <CircleCheck aria-hidden="true" className="size-4 shrink-0 text-green" />
              {label}
            </span>
            <span className="text-xs font-semibold text-green">{status}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 border-t border-line pt-4 text-xs text-secondary">
        Gateway activity recorded in the audit trail
      </p>
    </Card>
  );
}

export function WhyTeamsSwitch() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Why teams switch"
        title="Less chasing. More control."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {switchOutcomes.map(({ problem, outcome }) => (
          <Card className="h-full" key={problem}>
            <p className="text-base font-medium text-secondary">{problem}</p>
            <div className="my-5 flex items-center gap-2 text-brand">
              <ArrowRight aria-hidden="true" className="size-5" />
              <span className="h-px flex-1 bg-line" />
            </div>
            <h3 className="text-lg font-semibold text-ink">{outcome}</h3>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function HomeProcessSteps() {
  return (
    <Section variant="grey">
      <SectionHeading
        eyebrow="How it works"
        title="From receivables data to a closed payment loop"
        subtitle="Connect once, set the rules, then let eligible follow-ups run automatically—with your team in control."
      />
      <ol
        aria-label="How Due Nudge works"
        className="relative grid gap-8 before:absolute before:hidden before:left-[12.5%] before:right-[12.5%] before:top-5 before:h-px before:bg-line lg:grid-cols-4 lg:gap-6 lg:before:block"
      >
        {homeProcessSteps.map((step, index) => (
          <li
            className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 lg:block"
            key={step.title}
          >
            {index < homeProcessSteps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute -bottom-8 left-[19px] top-10 w-px bg-line lg:hidden"
              />
            )}
            <span className="relative z-10 inline-flex size-10 items-center justify-center rounded-full border border-brand bg-white text-sm font-semibold text-brand lg:mx-auto lg:flex">
              {index + 1}
            </span>
            <div className="pb-1 pt-1 lg:mt-4 lg:pt-0">
              <h3 className="text-base font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm text-secondary">{step.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function DetailedProcessSteps() {
  return (
    <ol aria-label="How Due Nudge works">
      {processSteps.map((step, index) => {
        const StepIcon = stepIcons[index];

        return (
          <li key={step.title}>
            <Section variant={index % 2 === 1 ? "grey" : "white"}>
              <article
                aria-labelledby={`step-${index + 1}-title`}
                className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
              >
                <div>
                  <div className="mb-5 flex items-center gap-3">
                    <IconBadge>
                      <StepIcon aria-hidden="true" />
                    </IconBadge>
                    <span className="text-sm font-semibold text-brand">
                      Step {index + 1}
                    </span>
                  </div>
                  <h2
                    className="text-2xl font-semibold leading-tight text-ink sm:text-3xl"
                    id={`step-${index + 1}-title`}
                  >
                    {step.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-secondary">{step.description}</p>
                </div>
                <StepMockup index={index} />
              </article>
            </Section>
          </li>
        );
      })}
    </ol>
  );
}
