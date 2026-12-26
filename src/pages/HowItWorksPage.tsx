import { Button, Section } from "../components/ui";
import { DetailedProcessSteps } from "../components/HowItWorksSections";

export default function HowItWorksPage() {
  return (
    <>
      <Section className="pb-8 sm:pb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
          How collections automation works
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          From ERP invoice to paid—with follow-ups on your rules
        </h1>
        <p className="mt-4 max-w-2xl text-secondary">
          Due Nudge checks receivables, prepares the right reminder and keeps
          following up on schedule. Start with manual approval, then automate
          trusted stages when you’re ready. Payments are verified and posted back
          to your ERP, so settled invoices leave the chase.
        </p>
      </Section>
      <DetailedProcessSteps />
      <Section variant="grey">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">
            Automation on your terms
          </p>
          <h2 className="mt-3 text-2xl font-semibold leading-tight text-ink sm:text-3xl">
            Start with approvals. Automate more as trust grows.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-secondary">
            Your team chooses which reminders can run automatically. Balances
            are checked before sending, customer preferences are respected, and
            unusual cases can return to a person.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button className="w-full sm:w-auto" to="/demo">
              Book a tailored demo
            </Button>
            <Button
              className="w-full sm:w-auto"
              to="/security#control"
              variant="secondary"
            >
              Explore automation controls
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
