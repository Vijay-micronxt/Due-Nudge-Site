import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, Section, SectionHeading } from "../components/ui";

const plans = ["Starter", "Growth", "Enterprise"];

const comparisonRows = [
  "Automated reminders",
  "WhatsApp and email",
  "Payment links",
  "Reports",
  "Setup support",
];

const pricingQuestions = [
  {
    question: "Is setup help included?",
    answer: "Setup help is included.",
  },
  {
    question: "How are WhatsApp message charges handled?",
    answer: "WhatsApp message charges are billed by the provider.",
  },
  {
    question: "Where does my accounting data come from?",
    answer: "Your accounting data stays the source of truth.",
  },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      <Section className="pb-8 sm:pb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
          Pricing
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          A plan for your collections team
        </h1>
        <p className="mt-4 max-w-2xl text-secondary">
          Talk with us about the right setup for your accounting system and
          collections workflow.
        </p>
      </Section>
      <Section>
        <div className="mb-8 flex justify-center">
          <div
            aria-label="Pricing period"
            className="inline-flex rounded border border-line bg-grey p-1"
            role="group"
          >
            <button
              aria-pressed={!annual}
              className={`min-h-11 rounded px-4 text-sm font-semibold ${
                annual ? "text-secondary" : "bg-white text-brand shadow-subtle"
              }`}
              onClick={() => setAnnual(false)}
              type="button"
            >
              Monthly
            </button>
            <button
              aria-pressed={annual}
              className={`min-h-11 rounded px-4 text-sm font-semibold ${
                annual ? "bg-white text-brand shadow-subtle" : "text-secondary"
              }`}
              onClick={() => setAnnual(true)}
              type="button"
            >
              Annual
            </button>
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => {
            const highlighted = plan === "Growth";

            return (
              <Card
                className={`flex h-full flex-col ${
                  highlighted ? "border-2 border-brand bg-blue-50/40" : ""
                }`}
                key={plan}
              >
                <h2 className="text-xl font-semibold text-ink">{plan}</h2>
                <p className="mt-2 text-sm text-secondary">[Plan details to be added]</p>
                <p className="mt-6 text-3xl font-semibold text-ink">[Price]</p>
                <p className="mt-1 text-sm text-secondary">
                  per {annual ? "year" : "month"}
                </p>
                <Link
                  className={`mt-6 inline-flex min-h-11 items-center justify-center rounded border px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    highlighted
                      ? "border-brand bg-brand text-white hover:bg-brand-hover"
                      : "border-brand bg-white text-brand hover:bg-blue-50"
                  }`}
                  to="/demo"
                >
                  Talk to us
                </Link>
              </Card>
            );
          })}
        </div>
      </Section>
      <Section variant="grey">
        <SectionHeading title="Compare plans" />
        <div className="overflow-x-auto rounded border border-line bg-white">
          <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
            <caption className="sr-only">Plan comparison</caption>
            <thead>
              <tr className="border-b border-line">
                <th className="px-4 py-4 font-semibold text-ink" scope="col">
                  Included
                </th>
                {plans.map((plan) => (
                  <th className="px-4 py-4 font-semibold text-ink" key={plan} scope="col">
                    {plan}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr className="border-b border-line last:border-0" key={row}>
                  <th className="px-4 py-4 font-medium text-ink" scope="row">
                    {row}
                  </th>
                  {plans.map((plan) => (
                    <td className="px-4 py-4 text-secondary" key={plan}>
                        [Plan details]
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section>
        <SectionHeading title="Pricing questions" />
        <div className="space-y-3">
          {pricingQuestions.map(({ question, answer }) => (
            <details className="rounded border border-line bg-white px-4" key={question}>
              <summary className="flex min-h-11 cursor-pointer list-none items-center py-3 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
                {question}
              </summary>
              <p className="pb-4 text-sm text-secondary">{answer}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
