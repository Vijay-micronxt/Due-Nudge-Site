import {
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Card, Section, SectionHeading } from "./ui";

const reportStats = [
  { label: "Total due", value: "₹4,56,000" },
  { label: "Collected this month", value: "₹1,24,000" },
  { label: "Promised", value: "₹86,000" },
  { label: "At risk", value: "₹62,000" },
];

const agingBuckets = [
  { label: "0–30", height: "h-12" },
  { label: "31–60", height: "h-20" },
  { label: "61–90", height: "h-14" },
  { label: "90+", height: "h-24" },
];

const reportBenefits = [
  "Reminder effectiveness by stage and channel.",
  "Payer ratings.",
  "Early risk alerts.",
];

const questions = [
  {
    question: "Which accounting systems does it work with?",
    answer:
      "ERPNext is available today. Tally, Busy, Zoho Books, Odoo and custom ERPs are coming soon; tell us yours when you book a demo.",
  },
  {
    question: "We use our own in-house ERP. Can you connect?",
    answer:
      "That's planned, through an API or a scheduled export of customers, invoices and payments.",
  },
  {
    question: "Do I have to approve every message?",
    answer: "No. Choose Manual, Semi-auto or Autopilot.",
  },
  {
    question: "Which WhatsApp provider?",
    answer: "The official WhatsApp Business API.",
  },
  {
    question: "What if a customer already paid?",
    answer:
      "The balance is re-checked right before sending, and reminders stop when payment is recorded.",
  },
  {
    question: "Is AI required?",
    answer: "No. It's optional and never changes amounts.",
  },
  {
    question: "Can I test safely?",
    answer: "Yes, with dry-run mode.",
  },
];

export function ReportsPreview() {
  return (
    <Section variant="grey">
      <SectionHeading
        eyebrow="Reports"
        title="See what is due and what is moving"
        subtitle="Sample data"
      />
      <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div
          aria-label="Sample collections report dashboard"
          className="rounded border border-line bg-white p-4 sm:p-6"
          role="group"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="font-semibold text-ink">Collections overview</h3>
            <span className="rounded bg-blue-50 px-2.5 py-1 text-xs font-semibold text-brand">
              Sample data
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {reportStats.map(({ label, value }) => (
              <div className="rounded border border-line p-3" key={label}>
                <p className="text-xs text-secondary">{label}</p>
                <p className="mt-1 text-sm font-semibold text-ink">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div className="rounded border border-line p-4">
              <p className="mb-4 text-xs font-semibold text-ink">Invoice aging</p>
              <div className="flex h-28 items-end justify-around gap-3">
                {agingBuckets.map(({ label, height }, index) => (
                  <div className="flex h-full flex-1 flex-col items-center justify-end gap-2" key={label}>
                    <span
                      aria-hidden="true"
                      className={`w-full max-w-10 rounded-t bg-brand ${
                        index === 1 ? "opacity-60" : index === 2 ? "opacity-75" : ""
                      } ${height}`}
                    />
                    <span className="text-[10px] text-secondary">{label} days</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded border border-line p-4">
              <p className="mb-3 text-xs font-semibold text-ink">DSO trend</p>
              <svg
                aria-label="Sample DSO trend"
                className="h-28 w-full"
                preserveAspectRatio="none"
                role="img"
                viewBox="0 0 240 90"
              >
                <path d="M4 75H236" fill="none" stroke="#E4E7EC" strokeWidth="1" />
                <path
                  d="M5 64 C34 58, 42 39, 72 46 S115 61, 143 37 S190 26, 235 12"
                  fill="none"
                  stroke="#0B5FD9"
                  strokeLinecap="round"
                  strokeWidth="3"
                />
              </svg>
            </div>
          </div>
        </div>
        <ul className="space-y-4">
          {reportBenefits.map((benefit) => (
            <li className="flex items-start gap-3 text-sm text-secondary" key={benefit}>
              <BarChart3 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" />
              {benefit}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
export function TestimonialsAndResults() {
  return (
    <>
      <Section>
        <SectionHeading eyebrow="Customer stories" title="What teams say" />
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2].map((item) => (
            <Card className="h-full" key={item}>
              <p className="text-lg font-medium text-ink">
                [Customer quote to be added]
              </p>
              <p className="mt-6 text-sm text-secondary">[Name, Company]</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section className="pt-0">
        <SectionHeading
          eyebrow="Results"
          title="Measured when real customer data is available"
        />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            "[x]% faster payment",
            "[x] hours saved a week",
            "[x] reminders sent",
          ].map((result) => (
            <Card className="h-full" key={result}>
              <span className="mb-3 inline-flex rounded bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
                TODO
              </span>
              <p className="text-lg font-semibold text-ink">{result}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}

export function HomeFAQ() {
  return (
    <Section variant="grey">
      <SectionHeading
        eyebrow="FAQ"
        title="Questions, answered"
        subtitle="Still have questions? Get in touch and we’ll be happy to help."
      />
      <div className="space-y-3">
        {questions.map(({ question, answer }) => (
          <details className="group rounded border border-line bg-white px-4" key={question}>
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
              {question}
              <ChevronDown
                aria-hidden="true"
                className="size-4 shrink-0 text-secondary transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="max-w-3xl pb-4 pr-8 text-sm text-secondary">{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function ClosingCTA() {
  return (
    <section className="bg-brand px-5 py-14 sm:px-8 sm:py-16">
      <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-white">
            <TrendingUp aria-hidden="true" className="size-4" />
            Due Nudge
          </div>
          <h2 className="max-w-2xl text-2xl font-semibold leading-tight text-white sm:text-3xl">
            Spend less time chasing and more time growing.
          </h2>
        </div>
        <Link
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded border border-white bg-white px-5 py-2.5 text-sm font-semibold text-brand hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          to="/demo"
        >
          Book a demo <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
