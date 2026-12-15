import { Section } from "../components/ui";
import {
  AutomationSafety,
  TemplateSteps,
  WhatsAppSpotlight,
} from "../components/WhatsAppSections";

export default function WhatsAppPage() {
  return (
    <>
      <Section className="pb-8 sm:pb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
          WhatsApp reminders
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          Polite payment reminders on WhatsApp
        </h1>
        <p className="mt-4 max-w-2xl text-secondary">
          Reach customers on a familiar channel with approved templates, clear
          payment details and controls that respect their preferences.
        </p>
      </Section>
      <WhatsAppSpotlight extended />
      <AutomationSafety expanded />
      <TemplateSteps />
    </>
  );
}
