import {
  ClipboardCheck,
  Database,
  FileClock,
  Hand,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { Card, IconBadge, Section, SectionHeading } from "../components/ui";

const securityPoints = [
  {
    title: "Your accounting system stays the source of truth",
    description:
      "Amounts, invoices and payments are read from it, never typed in or made up.",
    icon: Database,
  },
  {
    title: "We read only what collections need",
    description:
      "Customers, contacts, invoices, credit notes and payments.",
    icon: ShieldCheck,
  },
  {
    title: "Role-based access",
    description: "Collections managers approve; executives prepare.",
    icon: UsersRound,
  },
  {
    title: "Every message is logged",
    description: "The audit trail records who approved each message.",
    icon: FileClock,
  },
  {
    title: "Customer preferences matter",
    description: "Customer opt-in and do-not-contact preferences are respected.",
    icon: Hand,
  },
  {
    title: "Built-in controls",
    description: "Rehearse with dry run and stop all sending with one click.",
    icon: ClipboardCheck,
  },
];

export default function SecurityPage() {
  return (
    <>
      <Section className="pb-8 sm:pb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
          Security
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          Collections with clear controls
        </h1>
        <p className="mt-4 max-w-2xl text-secondary">
          Keep your accounting system as the source of truth and your team in
          control of every reminder.
        </p>
      </Section>
      <Section>
        <SectionHeading title="Designed for responsible follow-up" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {securityPoints.map(({ title, description, icon: Icon }) => (
            <Card className="h-full" key={title}>
              <IconBadge>
                <Icon aria-hidden="true" />
              </IconBadge>
              <h2 className="mt-4 text-base font-semibold text-ink">{title}</h2>
              <p className="mt-2 text-sm text-secondary">{description}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
