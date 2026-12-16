import {
  ArrowRight,
  BellRing,
  Check,
  CircleDollarSign,
  Clock3,
  Handshake,
  HeartHandshake,
  MailCheck,
  MessageCircle,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button, Card, IconBadge, SampleDataLabel, Section } from "../components/ui";
import { SHOW_TEAM } from "../config/site";

const problems = [
  {
    title: "Cash tied up in receivables",
    description: "Money you've already earned, waiting to come in.",
    icon: CircleDollarSign,
  },
  {
    title: "Hours lost to manual chasing",
    description: "Every week, across finance and sales.",
    icon: Clock3,
  },
  {
    title: "Relationships at risk",
    description: "From late, inaccurate or tone-deaf reminders.",
    icon: HeartHandshake,
  },
];

const beliefs = [
  {
    title: "Accuracy is non-negotiable.",
    description:
      "Every amount, invoice number and date comes from your books. A reminder with the wrong number does more harm than no reminder at all.",
    icon: CircleDollarSign,
  },
  {
    title: "People stay in control.",
    description:
      "Automation should earn trust step by step. That's why manual approval is the default, and autopilot is something you choose.",
    icon: UsersRound,
  },
  {
    title: "Firm with invoices, kind to people.",
    description:
      "Your customers are relationships, not tickets. Polite wording, quiet hours, opt-outs and daily limits are built in.",
    icon: HeartHandshake,
  },
  {
    title: "Work where your customers are.",
    description:
      "Email alone isn't enough. Due Nudge meets customers on WhatsApp, with statements and pay links attached.",
    icon: MessageCircle,
  },
];

const differences = [
  {
    title: "ERP-first, not spreadsheet-first.",
    description:
      "Due Nudge reads directly from your ERP or accounting system, so there's nothing to upload and nothing to reconcile twice.",
    icon: MailCheck,
  },
  {
    title: "Safety built into every step.",
    description:
      "Balance re-checks before sending, automatic stop on payment, dry-run rehearsals, a one-click stop and a complete audit trail.",
    icon: ShieldCheck,
  },
  {
    title: "Built for growing and global businesses.",
    description:
      "Multi-company, multi-currency and multi-channel, designed for distributors, manufacturers and traders from India to the Gulf and Europe.",
    icon: Handshake,
  },
];

const audiences = [
  {
    title: "Distributors and wholesalers",
    description: "Hundreds of trade customers on credit.",
    icon: UsersRound,
  },
  {
    title: "Manufacturers",
    description: "Dealer and channel networks.",
    icon: Handshake,
  },
  {
    title: "Traders and retailers",
    description: "B2B accounts managed across branches.",
    icon: CircleDollarSign,
  },
  {
    title: "Finance teams",
    description: "Control and visibility, not another tool to babysit.",
    icon: ShieldCheck,
  },
];

type TeamMember = {
  name: string;
  title: string;
  background: string;
  photo: string;
  linkedIn?: string;
};

// TODO: add real names, titles, photos and permission before enabling the team section.
const teamMembers: TeamMember[] = [];

function LeadershipSection() {
  return (
    <Section variant="grey">
      <h2 className="mb-6 text-2xl font-semibold text-ink">Leadership</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {teamMembers.map((member) => (
          <Card className="flex items-center gap-4" key={member.name}>
            <img
              alt={member.name}
              className="size-16 rounded border border-line object-cover"
              src={member.photo}
            />
            <div>
              <h3 className="font-semibold text-ink">{member.name}</h3>
              <p className="text-sm text-secondary">{member.title}</p>
              <p className="mt-1 text-sm text-secondary">{member.background}</p>
              {member.linkedIn && (
                <a className="mt-2 inline-flex text-sm font-semibold text-brand" href={member.linkedIn}>
                  LinkedIn
                </a>
              )}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export default function AboutPage() {
  return (
    <>
      <Section className="py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand">
              About Due Nudge
            </p>
            <h1 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
              We help good businesses get paid for the work they&apos;ve already done.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
              Late payments quietly drain cash, time and relationships. Due Nudge
              takes the chasing off your team&apos;s plate — politely, accurately and
              on your terms — so you can spend your energy on growth, not follow-ups.
            </p>
          </div>
          <div
            aria-label="Sample invoice reminder marked paid"
            className="relative mx-auto w-full max-w-xl rounded border border-line bg-white p-5 sm:p-8"
            role="img"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                <span className="inline-flex size-9 items-center justify-center rounded bg-blue-50 text-brand">
                  <BellRing aria-hidden="true" className="size-5" />
                </span>
                Due Nudge
              </span>
              <SampleDataLabel />
            </div>
            <div className="mt-6 rounded border border-line bg-grey p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-secondary">Invoice</p>
                  <p className="mt-1 text-base font-semibold text-ink">
                    Payment received
                  </p>
                </div>
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-green-50 text-green">
                  <Check aria-hidden="true" className="size-5" strokeWidth={3} />
                </span>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <span className="text-sm text-secondary">Reminder status</span>
                <span className="rounded bg-green-50 px-3 py-1 text-xs font-semibold text-green">
                  Paid
                </span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section className="py-14 sm:py-16" variant="grey">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
          <div>
            <h2 className="text-2xl font-semibold text-ink sm:text-3xl">
              Collections is the job nobody has time for.
            </h2>
            <p className="mt-4 text-secondary">
              In most finance teams, chasing payments means spreadsheets,
              copy-pasted messages and awkward phone calls. It&apos;s done when someone
              finds the time, which is usually too late.
            </p>
            <p className="mt-4 text-secondary">
              Reminders go out late or not at all. The same customer gets chased for
              an invoice they paid last week. Important accounts get the same generic
              email as everyone else. Meanwhile, cash that is already earned sits in
              receivables.
            </p>
            <p className="mt-4 text-secondary">
              We built Due Nudge to fix that. It doesn&apos;t replace your finance team:
              it gives them a reliable assistant that never forgets, never gets the
              number wrong and never sends anything you haven&apos;t allowed.
            </p>
          </div>
          <div className="grid gap-3">
            {problems.map(({ title, description, icon: Icon }) => (
              <Card className="flex items-start gap-4 p-4 sm:p-5" key={title}>
                <IconBadge className="shrink-0">
                  <Icon aria-hidden="true" />
                </IconBadge>
                <div>
                  <h3 className="font-semibold text-ink">{title}</h3>
                  <p className="mt-1 text-sm text-secondary">{description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <h2 className="mb-7 text-2xl font-semibold text-ink sm:text-3xl">
          What we believe
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {beliefs.map(({ title, description, icon: Icon }) => (
            <Card className="h-full" key={title}>
              <IconBadge>
                <Icon aria-hidden="true" />
              </IconBadge>
              <h3 className="mt-4 font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm text-secondary">{description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section variant="grey">
        <h2 className="mb-7 text-2xl font-semibold text-ink sm:text-3xl">
          How Due Nudge is different
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {differences.map(({ title, description, icon: Icon }) => (
            <Card className="h-full" key={title}>
              <IconBadge>
                <Icon aria-hidden="true" />
              </IconBadge>
              <h3 className="mt-4 font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm text-secondary">{description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="text-2xl font-semibold text-ink sm:text-3xl">
          Built by people who&apos;ve lived the problem.
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-secondary">
          Due Nudge is built by <strong className="text-ink">[Company legal name]</strong>,
          a team with <strong className="text-ink">[x] years</strong> of experience
          implementing ERP systems and finance processes for distributors,
          manufacturers and retailers. We saw the same pattern across{" "}
          <strong className="text-ink">[sectors/regions]</strong>: excellent ERPs,
          and collections still run on spreadsheets and memory.
        </p>
      </Section>

      <Section variant="grey">
        <h2 className="mb-7 text-2xl font-semibold text-ink sm:text-3xl">
          Who we work with
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map(({ title, description, icon: Icon }) => (
            <Card className="h-full" key={title}>
              <IconBadge>
                <Icon aria-hidden="true" />
              </IconBadge>
              <h3 className="mt-4 font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm text-secondary">{description}</p>
            </Card>
          ))}
        </div>
      </Section>

      {SHOW_TEAM && <LeadershipSection />}

      <section className="border-y border-line bg-blue-50 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="max-w-3xl text-sm leading-relaxed text-ink sm:text-base">
            Your ERP stays the source of truth, every message is approved and
            traced, and customers&apos; choices are always respected.
          </p>
          <Link
            className="inline-flex min-h-11 shrink-0 items-center text-sm font-semibold text-brand hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            to="/security"
          >
            Read how we keep you safe <ArrowRight aria-hidden="true" className="ml-2 size-4" />
          </Link>
        </div>
      </section>

      <section className="bg-brand px-5 py-14 sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className="max-w-2xl text-2xl font-semibold leading-tight text-white sm:text-3xl">
            Let&apos;s get your receivables moving.
          </h2>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button className="w-full border-white bg-white text-brand hover:bg-blue-50 sm:w-auto" to="/demo">
              Book a demo
            </Button>
            <Button className="w-full border-white bg-transparent text-white hover:bg-white/10 sm:w-auto" to="/contact" variant="secondary">
              Contact us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
