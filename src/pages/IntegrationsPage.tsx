import { ArrowRight, PlugZap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button, Card, IconBadge, Section, SectionHeading, StatusBadge } from "../components/ui";

const integrations = [
  {
    name: "ERPNext",
    status: "Available" as const,
    description:
      "Installs as an app; reads invoices, credit notes and payments in real time.",
  },
  { name: "Tally", status: "Coming soon" as const, description: "Connection planned." },
  { name: "Busy", status: "Coming soon" as const, description: "Connection planned." },
  {
    name: "Zoho Books",
    status: "Coming soon" as const,
    description: "Connection planned.",
  },
  { name: "Odoo", status: "Coming soon" as const, description: "Connection planned." },
  {
    name: "Custom / in-house ERP",
    status: "Coming soon" as const,
    description: "Connect through an API or a scheduled export.",
  },
];

const connectionSteps = [
  {
    title: "Connect",
    text: "Connect with an app, API or scheduled export.",
  },
  {
    title: "Read",
    text: "Due Nudge reads customers, invoices and payments.",
  },
  {
    title: "Stay in sync",
    text: "Payments recorded in your system stop reminders automatically.",
  },
];

export default function IntegrationsPage() {
  return (
    <>
      <Section className="pb-8 sm:pb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
          Integrations
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          Works with the system you already use
        </h1>
        <p className="mt-4 max-w-3xl text-secondary">
          Due Nudge reads customers, invoices and payments from your accounting
          system, sends reminders, and stops when payment is recorded there. You
          don&apos;t re-enter anything.
        </p>
      </Section>
      <Section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {integrations.map(({ name, status, description }) => (
            <Card className="flex h-full flex-col" key={name}>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold text-ink">{name}</h2>
                <StatusBadge status={status} />
              </div>
              <p className="mt-3 flex-1 text-sm text-secondary">{description}</p>
              {status === "Coming soon" && (
                <Link
                  className="mt-3 inline-flex min-h-11 items-center self-start text-sm font-semibold text-brand hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  to={`/demo?system=${encodeURIComponent(name)}`}
                >
                  Notify me <span aria-hidden="true" className="ml-1">→</span>
                </Link>
              )}
            </Card>
          ))}
        </div>
      </Section>
      <Section variant="grey">
        <SectionHeading title="How the connection works" />
        <ol className="grid gap-4 md:grid-cols-3">
          {connectionSteps.map(({ title, text }, index) => (
            <li className="h-full" key={title}>
              <Card className="h-full">
                <div className="mb-4 flex items-center gap-3">
                  <IconBadge>
                    <PlugZap aria-hidden="true" />
                  </IconBadge>
                  <span className="text-sm font-semibold text-brand">
                    Step {index + 1}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm text-secondary">{text}</p>
                {index < connectionSteps.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="mt-4 hidden size-4 text-brand md:block"
                  />
                )}
              </Card>
            </li>
          ))}
        </ol>
      </Section>
      <Section>
        <div className="flex flex-col items-start justify-between gap-5 rounded border border-line bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-semibold text-ink">Don&apos;t see your system?</h2>
            <p className="mt-2 text-sm text-secondary">
              Tell us what you use and we&apos;ll discuss the best way to connect it.
            </p>
          </div>
          <Button className="w-full sm:w-auto" to="/demo">
            Tell us what you use
          </Button>
        </div>
      </Section>
    </>
  );
}
