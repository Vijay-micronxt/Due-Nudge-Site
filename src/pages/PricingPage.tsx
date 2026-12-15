import { Link } from "react-router-dom";
import { Card, Section, SectionHeading } from "../components/ui";

const plans = [
  {
    name: "Growth",
    description: "A focused collections workflow for teams ready to reduce manual follow-up.",
    features: [
      "Automated reminders",
      "WhatsApp and email",
      "Approval controls",
      "Collections reporting",
    ],
  },
  {
    name: "Business",
    description: "A broader collections setup for teams coordinating work across the business.",
    features: [
      "Configurable reminder stages",
      "Team review workflows",
      "Payment status sync",
      "Collections reporting",
    ],
  },
  {
    name: "Enterprise",
    description: "Enterprise options for access, onboarding, integrations and data residency.",
    features: [
      "SSO",
      "Dedicated onboarding",
      "Custom connectors",
      "Priority support",
      "Data residency options",
    ],
  },
];

const pricingQuestions = [
  {
    question: "Is setup help included?",
    answer: "Discuss onboarding and setup with us for your system and requirements.",
  },
  {
    question: "How are WhatsApp message charges handled?",
    answer: "WhatsApp message charges are billed by the provider.",
  },
  {
    question: "Where does my accounting data come from?",
    answer: "Your ERP or accounting system remains the source of truth.",
  },
];

export default function PricingPage() {
  return (
    <>
      <Section className="pb-8 sm:pb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
          Pricing
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          A collections plan shaped around your business
        </h1>
        <p className="mt-4 max-w-2xl text-secondary">
          Talk with us about your ERP, collections workflow and the right scope for
          your team. Pricing is discussed directly with our team.
        </p>
      </Section>
      <Section>
        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map(({ name, description, features }) => (
            <Card className="flex h-full flex-col" key={name}>
              <h2 className="text-xl font-semibold text-ink">{name}</h2>
              <p className="mt-3 min-h-12 text-sm text-secondary">{description}</p>
              <p className="mt-6 text-2xl font-semibold text-ink">Talk to us</p>
              <p className="mt-1 text-sm text-secondary">Discuss pricing for your requirements.</p>
              <ul className="mt-6 flex-1 space-y-3">
                {features.map((feature) => (
                  <li className="flex gap-3 text-sm text-secondary" key={feature}>
                    <span aria-hidden="true" className="text-brand">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                className="mt-7 inline-flex min-h-11 items-center justify-center rounded border border-brand bg-white px-4 text-sm font-semibold text-brand hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                to="/demo"
              >
                Talk to us
              </Link>
            </Card>
          ))}
        </div>
      </Section>
      <Section variant="grey">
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
