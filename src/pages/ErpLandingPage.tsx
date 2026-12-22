import { ArrowRight, BadgeCheck, CircleHelp } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Button, Card, Section } from "../components/ui";
import {
  erpLandingPages,
  type ErpLandingPage as ErpLandingPageData,
} from "../content/erpLandingPages";
import { connectorAvailabilityNote } from "../config/site";

const benefits = [
  "Prepare reminders from invoice and payment information in your ERP.",
  "Keep message approval and customer contact preferences in view.",
  "Offer secure pay-by-link through your own supported gateway account.",
  "Stop reminders when payment is recorded and confirmed.",
];

function RelatedErpPages({ current }: { current: ErpLandingPageData }) {
  return (
    <Section variant="grey">
      <h2 className="text-2xl font-semibold text-ink">
        Explore other ERP options
      </h2>
      <ul className="mt-5 flex flex-wrap gap-3">
        {erpLandingPages
          .filter((page) => page.slug !== current.slug)
          .map((page) => (
            <li key={page.slug}>
              <Link
                className="inline-flex min-h-11 items-center rounded border border-line bg-white px-4 text-sm font-medium text-ink hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                to={`/integrations/${page.slug}`}
              >
                {page.system}
              </Link>
            </li>
          ))}
        <li>
          <Link
            className="inline-flex min-h-11 items-center rounded border border-line bg-white px-4 text-sm font-medium text-ink hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            to="/integrations"
          >
            All integrations
          </Link>
        </li>
      </ul>
    </Section>
  );
}

export default function ErpLandingPage() {
  const { systemSlug } = useParams();
  const page = erpLandingPages.find(({ slug }) => slug === systemSlug);

  if (!page) return <Navigate replace to="/integrations" />;

  return (
    <>
      <Section className="pb-8 sm:pb-10">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-secondary">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link className="underline underline-offset-2 hover:text-brand" to="/">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                className="underline underline-offset-2 hover:text-brand"
                to="/integrations"
              >
                Integrations
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {page.system}
            </li>
          </ol>
        </nav>
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
          ERP collections workflows
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          {page.heading}
        </h1>
        <p className="mt-4 max-w-3xl text-secondary">{page.intro}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button to={`/demo?system=${encodeURIComponent(page.system)}`}>
            Discuss {page.system} in a demo
          </Button>
          <Button to="/integrations" variant="secondary">
            View all integrations
          </Button>
        </div>
        <p className="mt-5 max-w-3xl text-sm text-secondary">
          {connectorAvailabilityNote}
        </p>
      </Section>

      <Section variant="grey">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="text-2xl font-semibold text-ink">
              Keep receivables follow-up tied to your books
            </h2>
            <p className="mt-4 leading-relaxed text-secondary">
              {page.audience}
            </p>
            <p className="mt-4 leading-relaxed text-secondary">
              {page.workflow}
            </p>
          </div>
          <Card className="h-full">
            <h2 className="text-lg font-semibold text-ink">
              A controlled collections workflow
            </h2>
            <ul className="mt-5 space-y-4">
              {benefits.map((benefit) => (
                <li className="flex gap-3 text-sm leading-relaxed text-secondary" key={benefit}>
                  <BadgeCheck
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-brand"
                  />
                  {benefit}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Confirm your environment",
              text: `Connector availability for ${page.system} depends on your edition, configuration and region.`,
            },
            {
              title: "Map the receivables workflow",
              text: "Discuss the customer, invoice, credit and payment data needed, plus your approval and reminder rules.",
            },
            {
              title: "Review a tailored demo",
              text: "Walk through the proposed connection, channels, gateway and controls with the Due Nudge team.",
            },
          ].map(({ title, text }) => (
            <Card className="h-full" key={title}>
              <h2 className="font-semibold text-ink">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-secondary">{text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section variant="grey">
        <div className="mx-auto max-w-3xl rounded border border-line bg-white p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <CircleHelp
              aria-hidden="true"
              className="mt-1 size-5 shrink-0 text-brand"
            />
            <div>
              <h2 className="text-xl font-semibold text-ink">
                Is Due Nudge available for every {page.system} edition?
              </h2>
              <p className="mt-3 leading-relaxed text-secondary">
                Not necessarily. Connector availability depends on your system,
                edition, configuration and region. Share those details with us
                and we&apos;ll confirm the appropriate connection approach
                before implementation.
              </p>
            </div>
          </div>
          <Link
            className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-brand hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            to={`/demo?system=${encodeURIComponent(page.system)}`}
          >
            Ask about {page.system}
            <ArrowRight aria-hidden="true" className="ml-2 size-4" />
          </Link>
        </div>
      </Section>

      <RelatedErpPages current={page} />

      <Section>
        <div className="flex flex-col items-start justify-between gap-5 rounded bg-brand p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-2xl font-semibold text-white">
              See how Due Nudge could fit your {page.system} workflow
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-white/85">
              {page.demoPrompt}
            </p>
          </div>
          <Button
            className="w-full shrink-0 border-white bg-white text-brand hover:bg-blue-50 sm:w-auto"
            to={`/demo?system=${encodeURIComponent(page.system)}`}
          >
            Book a tailored demo
          </Button>
        </div>
      </Section>
    </>
  );
}
