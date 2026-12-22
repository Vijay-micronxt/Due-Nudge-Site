import { ArrowRight, PlugZap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button, Card, IconBadge, Section, SectionHeading } from "../components/ui";
import {
  connectorAvailabilityNote,
  integrationGroups,
} from "../config/site";
import { erpLandingPages } from "../content/erpLandingPages";

const connectionSteps = [
  {
    title: "Connect",
    text: "Choose an appropriate connector, API or scheduled export for your system.",
  },
  {
    title: "Read",
    text: "Due Nudge reads customers, invoices and payments from your system.",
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
          Connect to the ERP or accounting system you already run
        </h1>
        <p className="mt-4 max-w-3xl text-secondary">
          Automate accounts receivable without replacing your ERP or accounting
          system. Due Nudge reads customers, invoices, credit notes and payments,
          sends approved reminders and stops chasing as soon as payment is
          confirmed. Confirm connector availability for your edition and region
          before implementation.
        </p>
      </Section>
      <Section className="pt-4 sm:pt-6">
        <div className="space-y-10">
          {integrationGroups.map(({ title, systems }) => (
            <section aria-labelledby={`group-${title}`} key={title}>
              <h2
                className="mb-4 text-xl font-semibold text-ink"
                id={`group-${title}`}
              >
                {title}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {systems.map(({ name, demoSystem }) => (
                  <Card className="flex h-full flex-col" key={name}>
                    <h3 className="text-lg font-semibold text-ink">{name}</h3>
                    <p className="mt-3 flex-1 text-sm text-secondary">
                      {demoSystem === "Custom / in-house"
                        ? "Connect via API or scheduled export."
                        : "Discuss the connector for your system, edition and region with our team."}
                    </p>
                    {erpLandingPages.find((page) => page.system === demoSystem) && (
                      <Link
                        className="mt-3 inline-flex min-h-11 items-center self-start text-sm font-medium text-secondary hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        to={`/integrations/${erpLandingPages.find((page) => page.system === demoSystem)?.slug}`}
                      >
                        Explore {name} workflows
                        <span aria-hidden="true" className="ml-1">→</span>
                      </Link>
                    )}
                    <Link
                      className="mt-4 inline-flex min-h-11 items-center self-start text-sm font-semibold text-brand hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      to={`/demo?system=${encodeURIComponent(demoSystem)}`}
                    >
                      Talk to us about {name}
                      <span aria-hidden="true" className="ml-1">→</span>
                    </Link>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="mt-8 border-t border-line pt-5 text-sm text-secondary">
          {connectorAvailabilityNote}
        </p>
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
              Tell us what you use and we&apos;ll discuss a suitable connection.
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
