import {
  ArrowRight,
  CalendarDays,
  CircleCheck,
  ClipboardCheck,
  PlugZap,
} from "lucide-react";
import {
  Card,
  IconBadge,
  SampleDataLabel,
  Section,
  SectionHeading,
} from "./ui";
import { integrationGroups } from "../config/site";

export const processSteps = [
  {
    title: "Connect your ERP or accounting system",
    summary: "Connect through an appropriate connector, API or scheduled export.",
    description:
      "Due Nudge reads customers, invoices and payments from your ERP or accounting system, so your team can keep working in the system it already uses.",
  },
  {
    title: "Pick your reminder stages",
    summary: "Set stages from before the due date through a final notice.",
    description:
      "Choose when reminders should go out, from three days before the due date through a final notice. Set different reminder rules for each customer group.",
  },
  {
    title: "Review the queue",
    summary: "Approve, edit or reject reminders—or automate trusted ones.",
    description:
      "Review each reminder before it goes out: approve it, make an edit or reject it. You can also let trusted reminders go out on their own.",
  },
  {
    title: "Get paid",
    summary: "Payment links help customers pay; recorded payments stop reminders.",
    description:
      "Give customers a pay-now link. When a payment is recorded in your accounting system, Due Nudge stops the reminders.",
  },
] as const;

const switchOutcomes = [
  { problem: "Chasing eats your week", outcome: "Reminders run themselves" },
  { problem: "Customers ignore email", outcome: "Reach them on WhatsApp" },
  { problem: "Paid invoices still get chased", outcome: "Stops the moment they pay" },
];

const stepIcons = [PlugZap, CalendarDays, ClipboardCheck, CircleCheck];

function StepMockup({ index }: { index: number }) {
  if (index === 0) {
    return (
      <Card aria-label="ERP and accounting system connections" className="bg-white">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="font-semibold text-ink">Connected systems</h3>
          <SampleDataLabel />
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
    return (
      <Card aria-label="Reminder stages example" className="bg-white">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-ink">Customer group: Standard terms</p>
          <SampleDataLabel />
        </div>
        <ol className="space-y-3">
          {["3 days before", "Due date", "Final notice"].map((stage, stageIndex) => (
            <li className="flex items-center gap-3" key={stage}>
              <span
                className={`size-2.5 rounded-full ${
                  stageIndex === 1 ? "bg-brand" : "border border-line bg-white"
                }`}
              />
              <span className="text-sm text-secondary">{stage}</span>
            </li>
          ))}
        </ol>
      </Card>
    );
  }

  if (index === 2) {
    return (
      <Card aria-label="Reminder review example" className="bg-white">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-ink">Review reminder</p>
          <SampleDataLabel />
        </div>
        <div className="mt-4 border-y border-line py-3">
          <p className="text-sm text-ink">Northwind Distribution Ltd</p>
          <p className="mt-1 text-sm font-medium text-ink">£18,420.00</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded bg-brand px-3 py-2 text-white">Approve</span>
          <span className="rounded border border-line px-3 py-2 text-ink">Edit</span>
          <span className="rounded border border-line px-3 py-2 text-ink">Reject</span>
        </div>
      </Card>
    );
  }

  return (
    <Card aria-label="Payment and reminder status example" className="bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="text-sm font-semibold text-ink">Brightline Retail GmbH</p>
          <p className="mt-1 text-xs text-secondary">
            Invoice INV-2026-0877 · €9,860.50
          </p>
        </div>
        <SampleDataLabel />
      </div>
      <div className="flex items-center gap-3 pt-4">
        <span className="flex size-8 items-center justify-center rounded-full bg-green-50 text-green">
          <CircleCheck aria-hidden="true" className="size-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">Payment recorded</p>
          <p className="text-xs text-secondary">Reminder stopped</p>
        </div>
      </div>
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
        title="A clear path from invoice to payment"
      />
      <ol
        aria-label="How Due Nudge works"
        className="relative grid gap-8 before:absolute before:hidden before:left-[12.5%] before:right-[12.5%] before:top-5 before:h-px before:bg-line lg:grid-cols-4 lg:gap-6 lg:before:block"
      >
        {processSteps.map((step, index) => (
          <li
            className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 lg:block"
            key={step.title}
          >
            {index < processSteps.length - 1 && (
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
