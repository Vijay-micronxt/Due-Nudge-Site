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
    title: "Confirm the connection",
    text: "Check your ERP or accounting product, version, configuration and region to determine an appropriate connector, API or scheduled export.",
  },
  {
    title: "Map receivables data",
    text: "Identify the customer contacts, invoices, balances, credits and payment records needed for your reminder workflow.",
  },
  {
    title: "Set collection controls",
    text: "Choose reminder stages, channels and approval modes. Start with a dry run to review prepared messages before sending.",
  },
  {
    title: "Close the payment loop",
    text: "Gateway-confirmed payments can be recorded in your ERP and stop further reminders for settled invoices.",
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
          Explore accounts receivable automation for ERPNext, Microsoft Dynamics
          365, Oracle NetSuite, Sage, SAP Business One, Odoo and other accounting
          systems. Due Nudge uses receivables data from your existing system to
          prepare controlled invoice reminders, offer secure payment links and
          stop chasing when payment is confirmed. The ERP remains your source of
          truth; connection availability depends on your product, edition,
          configuration and region.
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
                {systems.map(({ name, demoSystem }) => {
                  const landingPage = erpLandingPages.find(
                    (page) => page.system === demoSystem,
                  );

                  return (
                    <Card className="flex h-full flex-col" key={name}>
                      <h3 className="text-lg font-semibold text-ink">{name}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary">
                        {landingPage?.intro ??
                          (demoSystem === "Custom / in-house"
                            ? "Discuss an API or scheduled-export approach for your in-house system and the receivables fields your workflow needs."
                            : `Discuss connection options for ${name}, including your edition, configuration and region.`)}
                      </p>
                      {landingPage && (
                        <Link
                          className="mt-3 inline-flex min-h-11 items-center self-start text-sm font-medium text-secondary hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                          to={`/integrations/${landingPage.slug}`}
                        >
                          Explore {name} workflows
                          <span aria-hidden="true" className="ml-1">
                            →
                          </span>
                        </Link>
                      )}
                      <Link
                        className="mt-4 inline-flex min-h-11 items-center self-start text-sm font-semibold text-brand hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        to={`/demo?system=${encodeURIComponent(demoSystem)}`}
                      >
                        Talk to us about {name}
                        <span aria-hidden="true" className="ml-1">
                          →
                        </span>
                      </Link>
                    </Card>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
        <p className="mt-8 border-t border-line pt-5 text-sm text-secondary">
          {connectorAvailabilityNote}
        </p>
      </Section>
      <Section variant="grey">
        <SectionHeading
          eyebrow="Integration planning"
          title="A connection planned around your receivables workflow"
          subtitle="We confirm your environment and data flow before implementation, then review the reminder process with your team."
        />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
        <SectionHeading
          eyebrow="Data scope and control"
          title="Use the records collections actually needs"
        />
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="h-full">
            <h3 className="font-semibold text-ink">Read from your ERP</h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Customer contacts, open invoices, due dates, outstanding
              balances, credit notes, advances and recorded payments inform
              reminder eligibility and amounts.
            </p>
          </Card>
          <Card className="h-full">
            <h3 className="font-semibold text-ink">Follow your rules</h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Choose reminder timing, customer groups, WhatsApp or email and
              approval mode. Your team can review a dry run before messages go
              out.
            </p>
          </Card>
          <Card className="h-full">
            <h3 className="font-semibold text-ink">Keep the ERP authoritative</h3>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              Due Nudge checks balances before sending. Gateway-confirmed
              payments can be recorded in your books, where settled invoices
              stop receiving reminders.
            </p>
          </Card>
        </div>
      </Section>
      <Section variant="grey">
        <SectionHeading
          eyebrow="Common questions"
          title="ERP and accounting integration FAQs"
        />
        <div className="space-y-3">
          {[
            {
              question: "Which ERP and accounting systems can I connect?",
              answer:
                "The systems listed above are the ones to discuss with our team. The available connection method depends on your exact product, edition, configuration and region; a listing does not guarantee that a connector is available for every setup.",
            },
            {
              question: "Will Due Nudge replace my ERP or accounting software?",
              answer:
                "No. Your ERP remains the source of truth for invoices, customer balances, credits and recorded payments. Due Nudge adds a controlled workflow for reminders, customer replies and payment follow-up.",
            },
            {
              question: "What information is used for collections reminders?",
              answer:
                "The connection is scoped to the customer contacts, open invoices, due dates, balances, credits, advances and payments needed for collections. Confirm the exact fields and access during implementation.",
            },
            {
              question: "Can customers pay from a reminder?",
              answer:
                "Payment links can be included in WhatsApp and email reminders through your configured Razorpay, Paytm or Mswipe account. Payment methods and setup depend on the gateway account and the connection available for your ERP.",
            },
            {
              question: "What if my system is not listed?",
              answer:
                "Tell us the system name, version and deployment model. We can discuss whether an API or scheduled export is suitable, then confirm feasibility before proposing an implementation.",
            },
          ].map(({ question, answer }) => (
            <details
              className="group rounded border border-line bg-white px-4"
              key={question}
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
                {question}
                <span
                  aria-hidden="true"
                  className="text-brand transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-4xl pb-4 text-sm leading-relaxed text-secondary">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </Section>
      <Section>
        <div className="flex flex-col items-start justify-between gap-5 rounded border border-line bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-semibold text-ink">
              Don&apos;t see your system?
            </h2>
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
