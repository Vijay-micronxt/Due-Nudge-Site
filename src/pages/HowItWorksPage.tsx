import { Section } from "../components/ui";
import { DetailedProcessSteps } from "../components/HowItWorksSections";

export default function HowItWorksPage() {
  return (
    <>
      <Section className="pb-8 sm:pb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
          How it works
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          From unpaid invoice to the right reminder
        </h1>
        <p className="mt-4 max-w-2xl text-secondary">
          Connect your accounting system, set your reminder stages, review the queue
          and stop chasing when payment is recorded.
        </p>
      </Section>
      <DetailedProcessSteps />
    </>
  );
}
