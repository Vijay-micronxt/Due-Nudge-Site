import {
  ArrowRight,
  CalendarDays,
  CircleHelp,
  LifeBuoy,
  Mail,
  ShieldCheck,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import InvisibleTurnstile, {
  type InvisibleTurnstileHandle,
} from "../components/InvisibleTurnstile";
import { Button, Card, IconBadge, Section } from "../components/ui";
import { demoSystemOptions } from "../config/site";

const topics = [
  "Sales & pricing",
  "Product question",
  "Integrations",
  "Partnership",
  "Support (existing customer)",
  "Security & privacy",
  "Other",
];

const countries = [
  "India",
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "United Kingdom",
  "France",
  "Germany",
  "Other",
];

const contactOptions = [
  {
    title: "Sales",
    description: "Pricing, plans and enterprise requirements.",
    email: "sales@micronxt.com",
    topic: "sales",
    icon: Mail,
  },
  {
    title: "Support",
    description: "Existing customers: setup, templates or sending.",
    email: "support@micronxt.com",
    hours: "Mon–Fri, 9:30–18:30 IST",
    topic: "support",
    icon: LifeBuoy,
  },
  {
    title: "Security & privacy",
    description: "Security questionnaires, DPA requests and vulnerability reports.",
    email: "security@micronxt.com",
    topic: "security",
    icon: ShieldCheck,
  },
];

const contactFaq = [
  {
    question: "How quickly will you reply?",
    answer: "Within one business day on working days.",
  },
  {
    question: "Can I see a demo with my own ERP?",
    answer: "Yes. Pick your system in the demo form and we'll tailor it.",
  },
  {
    question: "Do you work with companies outside India?",
    answer:
      "Yes. Due Nudge supports multiple currencies and companies, and works with customers in the Gulf, Europe and beyond.",
  },
  {
    question: "I'm an existing customer with an urgent issue.",
    answer:
      "Email support@micronxt.com and include your company name and what you were doing.",
  },
  {
    question: "How do I request a DPA or send a security questionnaire?",
    answer:
      'Email security@micronxt.com, or pick "Security & privacy" in the form.',
  },
];

type ContactErrors = Record<string, string>;
type ContactPayload = Record<string, string>;
type ContactFieldEvent = ChangeEvent<
  HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
>;
type CaptchaStatus = "disabled" | "loading" | "ready" | "error";

function normalizeTopic(value: string | null) {
  if (!value) return "";
  const normalized = value.toLowerCase().replace(/[^a-z]/g, "");
  const aliases: Record<string, string> = {
    sales: "Sales & pricing",
    pricing: "Sales & pricing",
    salespricing: "Sales & pricing",
    product: "Product question",
    productquestion: "Product question",
    integration: "Integrations",
    integrations: "Integrations",
    partnership: "Partnership",
    support: "Support (existing customer)",
    security: "Security & privacy",
    privacy: "Security & privacy",
    securityprivacy: "Security & privacy",
    other: "Other",
  };
  return aliases[normalized] ?? "";
}

function EmailAddress({ address }: { address: string }) {
  if (address.includes("[")) {
    return <span className="text-sm font-medium text-secondary">{address}</span>;
  }
  return (
    <a className="text-sm font-medium text-brand" href={`mailto:${address}`}>
      {address}
    </a>
  );
}

function ContactField({
  autoComplete,
  error,
  label,
  maxLength,
  minLength,
  name,
  onChange,
  placeholder,
  required = false,
  type = "text",
}: {
  autoComplete?: string;
  error?: string;
  label: string;
  maxLength?: number;
  minLength?: number;
  name: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  type?: string;
}) {
  const errorId = `${name}-error`;

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-ink" htmlFor={name}>
        {label} {required && <span aria-hidden="true" className="text-red">*</span>}
      </label>
      <input
        aria-describedby={error ? errorId : undefined}
        aria-invalid={Boolean(error)}
        autoComplete={autoComplete}
        className="min-h-11 w-full rounded border border-line px-3 py-2 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        id={name}
        maxLength={maxLength}
        minLength={minLength}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        type={type}
      />
      {error && (
        <p className="mt-1 text-sm text-red-700" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function ContactSelect({
  error,
  label,
  name,
  onChange,
  options,
  placeholder,
  required = false,
  value,
}: {
  error?: string;
  label: string;
  name: string;
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  options: readonly string[];
  placeholder: string;
  required?: boolean;
  value?: string;
}) {
  const errorId = `${name}-error`;

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-ink" htmlFor={name}>
        {label} {required && <span aria-hidden="true" className="text-red">*</span>}
      </label>
      <select
        aria-describedby={error ? errorId : undefined}
        aria-invalid={Boolean(error)}
        className="min-h-11 w-full rounded border border-line bg-white px-3 py-2 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        id={name}
        name={name}
        onChange={onChange}
        required={required}
        value={value}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-sm text-red-700" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const { hash } = useLocation();
  const [topic, setTopic] = useState(() =>
    normalizeTopic(searchParams.get("topic")),
  );
  const [system, setSystem] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [captchaStatus, setCaptchaStatus] = useState<CaptchaStatus>("disabled");
  const pendingPayloadRef = useRef<ContactPayload | null>(null);
  const captchaRef = useRef<InvisibleTurnstileHandle>(null);
  const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;
  const captchaSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

  useEffect(() => {
    setTopic(normalizeTopic(searchParams.get("topic")));
  }, [searchParams]);

  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [hash]);

  const handleCaptchaStatus = useCallback((status: CaptchaStatus) => {
    setCaptchaStatus(status);
  }, []);

  const handleCaptchaFailure = useCallback(() => {
    pendingPayloadRef.current = null;
    setSubmitting(false);
    setSubmitError(
      "The security check failed. Please try again, or email hello@micronxt.com.",
    );
  }, []);

  const sendContactRequest = useCallback(
    async (payload: ContactPayload) => {
      setSubmitError("");
      setSubmitting(true);
      try {
        if (endpoint) {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          if (!response.ok) {
            throw new Error(`Contact request failed with status ${response.status}.`);
          }
        } else {
          const { captchaToken: _captchaToken, ...logPayload } = payload;
          console.info("Contact form submission (sample submission):", logPayload);
        }
        setSubmitted(true);
      } catch (error) {
        console.error("Contact form submission failed.", error);
        setSubmitError(
          "Something went wrong sending your message. Please try again, or email hello@micronxt.com.",
        );
      } finally {
        pendingPayloadRef.current = null;
        setSubmitting(false);
        captchaRef.current?.reset();
      }
    },
    [endpoint],
  );

  const handleCaptchaToken = useCallback(
    (token: string) => {
      if (!token) {
        if (pendingPayloadRef.current) handleCaptchaFailure();
        return;
      }
      const payload = pendingPayloadRef.current;
      if (!payload) return;
      pendingPayloadRef.current = null;
      void sendContactRequest({ ...payload, captchaToken: token });
    },
    [handleCaptchaFailure, sendContactRequest],
  );

  function clearFieldError(event: ContactFieldEvent) {
    const name = event.currentTarget.name;
    setErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: ContactErrors = {};
    const value = (name: string) => String(data.get(name) ?? "").trim();

    for (const [name, label] of [
      ["fullName", "Full name"],
      ["email", "Work email"],
      ["company", "Company"],
      ["message", "Message"],
    ]) {
      if (!value(name)) nextErrors[name] = `${label} is required.`;
    }

    if (value("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) {
      nextErrors.email = "Enter a valid work email.";
    }
    if (value("message").length > 0 && value("message").length < 20) {
      nextErrors.message = "Enter at least 20 characters.";
    }
    if (value("message").length > 2000) {
      nextErrors.message = "Keep your message to 2,000 characters or fewer.";
    }
    if (system === "Other" && !value("otherSystem")) {
      nextErrors.otherSystem = "Tell us which system you use.";
    }
    if (data.get("consent") !== "on") {
      nextErrors.consent =
        "Please agree to Due Nudge contacting you about your enquiry.";
    }

    if (value("website")) {
      console.warn("Contact form submission blocked by the honeypot.");
      setSubmitError(
        "Something went wrong sending your message. Please try again, or email hello@micronxt.com.",
      );
      return;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = form.querySelector<HTMLElement>(
        `[name="${Object.keys(nextErrors)[0]}"]`,
      );
      firstInvalid?.focus();
      return;
    }

    if (endpoint && !captchaSiteKey) {
      setSubmitError(
        "Contact form security verification isn't configured yet. Please email hello@micronxt.com.",
      );
      return;
    }

    const payload: ContactPayload = {};
    for (const [name, entry] of data.entries()) {
      if (name !== "website") payload[name] = String(entry).trim();
    }
    payload.topic = topic;
    payload.system = system;
    setFirstName(value("fullName").split(/\s+/)[0]);

    if (captchaSiteKey) {
      if (captchaStatus !== "ready" || !captchaRef.current) {
        setSubmitError("The security check is not ready. Please try again in a moment.");
        return;
      }
      pendingPayloadRef.current = payload;
      setSubmitting(true);
      try {
        captchaRef.current.execute();
      } catch (error) {
        console.error("Could not start Cloudflare Turnstile.", error);
        pendingPayloadRef.current = null;
        setSubmitting(false);
        setSubmitError(
          "The security check could not start. Please try again, or email hello@micronxt.com.",
        );
      }
      return;
    }

    void sendContactRequest(payload);
  }

  return (
    <>
      <Section className="pb-8 sm:pb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
          Contact
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          Talk to the Due Nudge team.
        </h1>
        <p className="mt-4 max-w-2xl text-secondary">
          Questions about features, integrations, pricing or security? Tell us a
          little about your business and we&apos;ll get back to you within{" "}
          <strong className="font-semibold text-ink">one business day</strong>.
        </p>
      </Section>

      <Section className="pt-4 sm:pt-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="flex h-full flex-col">
            <IconBadge>
              <CalendarDays aria-hidden="true" />
            </IconBadge>
            <h2 className="mt-4 font-semibold text-ink">Book a demo</h2>
            <p className="mt-2 flex-1 text-sm text-secondary">
              See Due Nudge with your own collections scenario.
            </p>
            <Button className="mt-5 w-full" to="/demo">
              Book a demo
            </Button>
          </Card>
          {contactOptions.map(({ title, description, email, hours, topic: optionTopic, icon: Icon }) => (
            <Card className="flex h-full flex-col" key={title}>
              <IconBadge>
                <Icon aria-hidden="true" />
              </IconBadge>
              <h2 className="mt-4 font-semibold text-ink">{title}</h2>
              <p className="mt-2 flex-1 text-sm text-secondary">{description}</p>
              <div className="mt-4">
                <EmailAddress address={email} />
                {hours && <p className="mt-1 text-xs text-secondary">{hours}</p>}
              </div>
              <Link
                className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                to={`/contact?topic=${optionTopic}#contact-form`}
              >
                Send an enquiry <ArrowRight aria-hidden="true" className="ml-2 size-4" />
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="scroll-mt-20" id="contact-form" variant="grey">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:gap-12">
          <Card className="p-5 sm:p-8">
            {submitted ? (
              <div aria-live="polite" className="py-8">
                <h2 className="text-2xl font-semibold text-ink">
                  Thanks, {firstName}.
                </h2>
                <p className="mt-3 text-secondary">
                  We&apos;ve received your message and will reply within{" "}
                  <strong className="font-semibold text-ink">one business day</strong>.
                  For urgent support, email support@micronxt.com.
                </p>
              </div>
            ) : (
              <form className="space-y-5" noValidate onSubmit={handleSubmit}>
                <div>
                  <h2 className="text-xl font-semibold text-ink">Send us a message</h2>
                  <p className="mt-1 text-sm text-secondary">
                    Fields marked * are required.
                  </p>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <ContactField
                    autoComplete="name"
                    error={errors.fullName}
                    label="Full name"
                    name="fullName"
                    onChange={clearFieldError}
                    required
                  />
                  <ContactField
                    autoComplete="email"
                    error={errors.email}
                    label="Work email"
                    name="email"
                    onChange={clearFieldError}
                    required
                    type="email"
                  />
                  <ContactField
                    autoComplete="organization"
                    error={errors.company}
                    label="Company"
                    name="company"
                    onChange={clearFieldError}
                    required
                  />
                  <ContactField
                    autoComplete="tel"
                    label="Phone (optional)"
                    name="phone"
                    onChange={clearFieldError}
                    placeholder="Include country code"
                    type="tel"
                  />
                  <ContactSelect
                    label="Country"
                    name="country"
                    onChange={clearFieldError}
                    options={countries}
                    placeholder="Choose a country"
                  />
                  <ContactSelect
                    label="Topic"
                    name="topic"
                    onChange={(event) => {
                      setTopic(event.currentTarget.value);
                      clearFieldError(event);
                    }}
                    options={topics}
                    placeholder="Choose a topic"
                    value={topic}
                  />
                  <ContactSelect
                    label="ERP / accounting system (optional)"
                    name="system"
                    onChange={(event) => {
                      setSystem(event.currentTarget.value);
                      clearFieldError(event);
                    }}
                    options={demoSystemOptions}
                    placeholder="Choose a system"
                    value={system}
                  />
                  {system === "Other" && (
                    <ContactField
                      error={errors.otherSystem}
                      label="Which system do you use?"
                      name="otherSystem"
                      onChange={clearFieldError}
                      required
                    />
                  )}
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-ink" htmlFor="message">
                      Message <span aria-hidden="true" className="text-red">*</span>
                    </label>
                    <textarea
                      aria-describedby={errors.message ? "message-error" : undefined}
                      aria-invalid={Boolean(errors.message)}
                      className="min-h-36 w-full rounded border border-line px-3 py-2 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      id="message"
                      maxLength={2000}
                      minLength={20}
                      name="message"
                      onChange={clearFieldError}
                      placeholder="How can we help?"
                      required
                    />
                    <div className="mt-1 flex items-start justify-between gap-3">
                      {errors.message ? (
                        <p className="text-sm text-red-700" id="message-error" role="alert">
                          {errors.message}
                        </p>
                      ) : (
                        <p className="text-xs text-secondary">20–2,000 characters</p>
                      )}
                    </div>
                  </div>
                </div>

                <div aria-hidden="true" hidden>
                  <label htmlFor="website">Leave this field empty</label>
                  <input
                    autoComplete="off"
                    id="website"
                    name="website"
                    tabIndex={-1}
                    type="text"
                  />
                </div>

                <div>
                  <label className="flex min-h-11 items-start gap-3 text-sm text-secondary" htmlFor="consent">
                    <input
                      aria-describedby={errors.consent ? "consent-error" : undefined}
                      aria-invalid={Boolean(errors.consent)}
                      className="mt-1 size-4 accent-brand"
                      id="consent"
                      name="consent"
                      onChange={clearFieldError}
                      required
                      type="checkbox"
                    />
                    <span>
                      I agree to Due Nudge contacting me about my enquiry. See our{" "}
                      <Link className="font-medium text-brand underline" to="/privacy">
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1 text-sm text-red-700" id="consent-error" role="alert">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <InvisibleTurnstile
                  onError={handleCaptchaFailure}
                  onStatusChange={handleCaptchaStatus}
                  onToken={handleCaptchaToken}
                  ref={captchaRef}
                  siteKey={captchaSiteKey}
                />
                {submitError && (
                  <p aria-live="assertive" className="text-sm text-red-700">
                    {submitError}
                  </p>
                )}
                <Button className="w-full sm:w-auto" disabled={submitting} type="submit">
                  {submitting ? "Sending…" : "Send message"}
                </Button>
              </form>
            )}
          </Card>

          <aside className="pt-2">
            <h2 className="text-xl font-semibold text-ink">What happens next</h2>
            <ol className="mt-5 space-y-5">
              {[
                "We read your message and route it to the right person: sales, product, support or security.",
                "We reply within one business day, usually sooner.",
                "If it helps, we set up a short call or a tailored demo with your own ERP scenario.",
              ].map((step, index) => (
                <li className="flex gap-3" key={step}>
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-brand bg-white text-sm font-semibold text-brand">
                    {index + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-secondary">{step}</p>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </Section>

      <Section variant="grey">
        <div className="grid gap-6 rounded border border-line bg-white p-5 sm:grid-cols-2 sm:p-7">
          <div>
            <h2 className="text-xl font-semibold text-ink">
              MicroNXT Solution Private Limited
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-secondary">
              No. 308, 3rd Floor, Regent Prime, Property No. 48, Whitefield Main
              Road, Whitefield, Bengaluru, Karnataka 560066, India
            </p>
          </div>
          <div className="grid gap-3 text-sm sm:grid-cols-2">
            <p>
              <span className="block font-semibold text-ink">Email</span>
              <a
                className="mt-1 inline-flex min-h-11 items-center text-brand underline underline-offset-2"
                href="mailto:hello@micronxt.com"
              >
                hello@micronxt.com
              </a>
            </p>
            <p>
              <span className="block font-semibold text-ink">CIN</span>
              <span className="mt-1 block text-secondary">
                U74999KA2016PTC092737
              </span>
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col items-start justify-between gap-5 rounded border border-line bg-white p-5 sm:flex-row sm:items-center sm:p-7">
          <div>
            <h2 className="text-xl font-semibold text-ink">ERP partners and resellers</h2>
            <p className="mt-2 max-w-2xl text-sm text-secondary">
              Implementing ERPs for clients? Partner with us to add collections
              automation to your projects.
            </p>
          </div>
          <Link
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded border border-brand bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            to="/contact?topic=partnership#contact-form"
          >
            Become a partner <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </Section>

      <Section variant="grey">
        <h2 className="mb-6 text-2xl font-semibold text-ink sm:text-3xl">
          Contact FAQ
        </h2>
        <div className="space-y-3">
          {contactFaq.map(({ question, answer }) => (
            <details className="group rounded border border-line bg-white px-4" key={question}>
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
                {question}
                <CircleHelp
                  aria-hidden="true"
                  className="size-4 shrink-0 text-brand"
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
