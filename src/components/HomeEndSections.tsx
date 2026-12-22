import {
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  Card,
  Section,
  SectionHeading,
} from "./ui";
import { SHOW_SOCIAL_PROOF } from "../config/site";

const reportStats = [
  { label: "Total due", value: "$2,480,600" },
  { label: "Collected this month", value: "$1,126,300" },
  { label: "Promised", value: "$214,900" },
  { label: "At risk", value: "$96,450" },
];

const agingBuckets = [
  { label: "0–30", amount: "$1.21M", height: "h-24" },
  { label: "31–60", amount: "$640K", height: "h-16" },
  { label: "61–90", amount: "$390K", height: "h-12" },
  { label: "90+", amount: "$240K", height: "h-8" },
];

const reportBenefits = [
  "Reminder effectiveness by stage and channel.",
  "Payer ratings.",
  "Early risk alerts.",
];

const questions = [
  {
    question: "Which systems does it work with?",
    answer:
      "Due Nudge connects with leading ERPs and accounting systems — including Microsoft Dynamics 365, NetSuite, Sage, SAP Business One, Odoo, Zoho Books, Tally and ERPNext — and with in-house ERPs through an API or scheduled export. Tell us your system and edition when you book a demo.",
  },
  {
    question: "We use our own in-house ERP. Can you connect?",
    answer:
      "Due Nudge can connect to in-house ERPs through an API or scheduled export of customers, invoices and payments.",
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
    question: "Can customers pay from a reminder?",
    answer:
      "Yes. Due Nudge can add a secure, invoice-specific Pay now link to WhatsApp and a Pay column to email. Customers pay through your Razorpay, Paytm or Mswipe account using the methods that gateway supports.",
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

export function ReportsDashboard() {
  return (
    <div
      aria-label="Collections report dashboard"
      className="rounded border border-line bg-white p-4 sm:p-6"
      role="group"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold text-ink">Collections overview</h3>
        <div
          aria-label="Currency switcher, USD selected"
          className="inline-flex items-center gap-1 rounded border border-line bg-grey p-1 text-xs font-semibold"
          role="group"
        >
          {["USD", "EUR", "INR"].map((currency) => (
            <span
              aria-current={currency === "USD" ? "true" : undefined}
              className={`rounded px-2 py-1 ${
                currency === "USD" ? "bg-white text-brand shadow-subtle" : "text-secondary"
              }`}
              key={currency}
            >
              {currency}
            </span>
          ))}
        </div>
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
          <div className="flex h-40 items-end justify-around gap-2">
            {agingBuckets.map(({ label, amount, height }) => (
              <div
                className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1"
                key={label}
              >
                <span className="whitespace-nowrap text-[10px] font-medium text-secondary">
                  {amount}
                </span>
                <span
                  aria-hidden="true"
                  className={`w-full max-w-10 rounded-t bg-brand ${height}`}
                />
                <span className="text-[10px] text-secondary">{label}</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-[10px] text-secondary">Days overdue</p>
        </div>
        <div className="rounded border border-line p-4">
          <p className="mb-3 text-xs font-semibold text-ink">DSO trend</p>
          <svg
            aria-label="DSO trend: 58, 49 and 43 days over three quarters"
            className="h-24 w-full"
            preserveAspectRatio="none"
            role="img"
            viewBox="0 0 240 90"
          >
            <path d="M4 75H236" fill="none" stroke="#E4E7EC" strokeWidth="1" />
            <path
              d="M10 15 C45 18, 60 28, 120 40 S185 55, 230 68"
              fill="none"
              stroke="#0B5FD9"
              strokeLinecap="round"
              strokeWidth="3"
            />
            <circle cx="10" cy="15" r="4" fill="#0B5FD9" />
            <circle cx="120" cy="40" r="4" fill="#0B5FD9" />
            <circle cx="230" cy="68" r="4" fill="#0B5FD9" />
          </svg>
          <div className="mt-2 grid grid-cols-3 text-center text-[10px] text-secondary">
            <span>Q1 · 58 days</span>
            <span>Q2 · 49 days</span>
            <span>Q3 · 43 days</span>
          </div>
          <p className="sr-only">58 → 49 → 43 days over three quarters.</p>
        </div>
      </div>
    </div>
  );
}

export function ReportsPreview() {
  return (
    <Section variant="grey">
      <SectionHeading
        eyebrow="Reports"
        title="See what is due and what is moving"
      />
      <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <ReportsDashboard />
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

type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company: string;
  permission: string;
};

type ResultMetric = { label: string; value: string; source: string };

// TODO: add a real quote, name, title, company, and permission before enabling social proof.
const testimonials: Testimonial[] = [];
// TODO: add customer names only after receiving permission to display them.
const customerLogos: string[] = [];
// TODO: add verified result figures with their source and permission.
const resultMetrics: ResultMetric[] = [];

function TestimonialsSection() {
  return (
    <Section>
      <SectionHeading eyebrow="Customer stories" title="What teams say" />
      <div className="grid gap-4 md:grid-cols-2">
        {testimonials.map(({ quote, name, title, company }) => (
          <Card className="h-full" key={`${name}-${company}`}>
            <p className="text-lg font-medium text-ink">{quote}</p>
            <p className="mt-6 text-sm text-secondary">
              {name}, {title}, {company}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function CustomerLogosSection() {
  return (
    <Section className="pt-0">
      <SectionHeading title="Teams using Due Nudge" />
      <ul className="flex flex-wrap gap-3">
        {customerLogos.map((name) => (
          <li className="rounded border border-line bg-white px-4 py-3" key={name}>
            {name}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function ResultsSection() {
  return (
    <Section className="pt-0">
      <SectionHeading
        eyebrow="Results"
        title="Measured with verified customer data"
      />
      <div className="grid gap-4 sm:grid-cols-3">
        {resultMetrics.map(({ label, value, source }) => (
          <Card className="h-full" key={label}>
            <p className="text-sm text-secondary">{label}</p>
            <p className="mt-2 text-2xl font-semibold text-ink">{value}</p>
            <p className="mt-2 text-xs text-secondary">{source}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}

export function TestimonialsAndResults() {
  if (!SHOW_SOCIAL_PROOF) return null;

  return (
    <>
      <TestimonialsSection />
      <CustomerLogosSection />
      <ResultsSection />
    </>
  );
}

export function HomeFAQ() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: questions.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: {
                "@type": "Answer",
                text: answer,
              },
            })),
          }),
        }}
      />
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
    </>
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
