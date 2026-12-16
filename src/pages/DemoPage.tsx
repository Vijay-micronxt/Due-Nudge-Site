import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useSearchParams } from "react-router-dom";
import InvisibleTurnstile, {
  type InvisibleTurnstileHandle,
} from "../components/InvisibleTurnstile";
import { Button, Card, Section } from "../components/ui";
import { demoSystemOptions } from "../config/site";

const accountingSystems = [...demoSystemOptions];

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

const invoiceRanges = [
  "Fewer than 100",
  "100–500",
  "501–2,000",
  "More than 2,000",
];

const annualRevenueRanges = ["Under $5M", "$5–50M", "$50–250M", "$250M+"];

const billedCustomerRanges = [
  "Fewer than 1,000",
  "1,000–10,000",
  "10,001–50,000",
  "More than 50,000",
];

function normalizeSystem(value: string | null) {
  if (!value) return "";
  const normalized = value.toLowerCase().replace(/[^a-z0-9]/g, "");

  if (normalized.includes("custom") || normalized.includes("inhouse")) {
    return "Custom / in-house";
  }
  return accountingSystems.find(
    (system) => system.toLowerCase().replace(/[^a-z0-9]/g, "") === normalized,
  ) ?? "";
}

export default function DemoPage() {
  const [searchParams] = useSearchParams();
  const [system, setSystem] = useState(() =>
    normalizeSystem(searchParams.get("system")),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [captchaStatus, setCaptchaStatus] = useState<
    "disabled" | "loading" | "ready" | "error"
  >("disabled");
  const pendingPayloadRef = useRef<Record<string, string> | null>(null);
  const captchaRef = useRef<InvisibleTurnstileHandle>(null);
  const endpoint = import.meta.env.VITE_DEMO_FORM_ENDPOINT;
  const captchaSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

  useEffect(() => {
    setSystem(normalizeSystem(searchParams.get("system")));
  }, [searchParams]);

  const handleCaptchaStatus = useCallback(
    (status: "disabled" | "loading" | "ready" | "error") => {
      setCaptchaStatus(status);
    },
    [],
  );

  const handleCaptchaFailure = useCallback(() => {
    pendingPayloadRef.current = null;
    setSubmitting(false);
    setSubmitError(
      "The security check failed. Please try again or email us for help.",
    );
  }, []);

  const sendDemoRequest = useCallback(
    async (payload: Record<string, string>) => {
      setSubmitting(true);
      try {
        if (endpoint) {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          if (!response.ok) {
            throw new Error(`Demo request failed with status ${response.status}.`);
          }
        } else {
          const { captchaToken: _captchaToken, ...logPayload } = payload;
          // TODO: connect the CRM by setting VITE_DEMO_FORM_ENDPOINT.
          console.info("Demo request (Sample submission):", logPayload);
        }
        setSubmitted(true);
      } catch (error) {
        console.error("Demo form submission failed.", error);
        setSubmitError(
          "We couldn’t send your request. Please try again in a moment.",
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
      void sendDemoRequest({ ...payload, captchaToken: token });
    },
    [handleCaptchaFailure, sendDemoRequest],
  );

  function clearFieldError(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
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
    const nextErrors: Record<string, string> = {};
    const value = (name: string) => String(data.get(name) ?? "").trim();

    for (const [name, label] of [
      ["name", "Name"],
      ["email", "Work email"],
      ["company", "Company"],
      ["phone", "Phone"],
      ["country", "Country"],
      ["system", "ERP / accounting system"],
      ["annualRevenue", "Annual revenue"],
      ["customerCount", "Number of customers billed"],
      ["invoiceRange", "Invoices per month"],
    ]) {
      if (!value(name)) nextErrors[name] = `${label} is required.`;
    }

    if (value("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) {
      nextErrors.email = "Enter a valid work email.";
    }
    if (value("system") === "Other" && !value("otherSystem")) {
      nextErrors.otherSystem = "Tell us which accounting system you use.";
    }
    if (data.get("consent") !== "on") {
      nextErrors.consent = "Please agree to be contacted about Due Nudge.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = form.querySelector<HTMLElement>(
        `[name="${Object.keys(nextErrors)[0]}"]`,
      );
      firstInvalid?.focus();
      return;
    }

    if (value("website")) {
      console.warn("Demo form submission blocked by the honeypot.");
      setSubmitError("We couldn’t send your request. Please try again in a moment.");
      return;
    }

    if (endpoint && !captchaSiteKey) {
      setSubmitError("Form security verification isn't configured yet.");
      return;
    }

    const payload: Record<string, string> = {};
    for (const [name, entry] of data.entries()) {
      if (name !== "website") payload[name] = String(entry).trim();
    }
    payload.system = system;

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
        setSubmitError("The security check could not start. Please try again.");
      }
      return;
    }

    void sendDemoRequest(payload);
  }

  return (
    <>
      <Section className="pb-8 sm:pb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
          Book a demo
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          See how Due Nudge fits your collections workflow
        </h1>
        <p className="mt-4 max-w-2xl text-secondary">
          Tell us a little about your team and ERP or accounting system. We’ll be in touch
          to arrange a walkthrough.
        </p>
      </Section>
      <Section className="pt-4 sm:pt-6">
        <Card className="mx-auto max-w-3xl p-5 sm:p-8">
          {submitted ? (
            <div aria-live="polite" className="py-8 text-center">
              <h2 className="text-2xl font-semibold text-ink">Thanks for reaching out.</h2>
              <p className="mt-3 text-secondary">
                Your demo request has been received. We’ll be in touch.
              </p>
            </div>
          ) : (
            <form className="space-y-5" noValidate onSubmit={handleSubmit}>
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
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  autoComplete="name"
                  error={errors.name}
                  label="Name"
                  name="name"
                  onChange={clearFieldError}
                />
                <Field
                  autoComplete="email"
                  error={errors.email}
                  label="Work email"
                  name="email"
                  onChange={clearFieldError}
                  type="email"
                />
                <Field
                  autoComplete="organization"
                  error={errors.company}
                  label="Company"
                  name="company"
                  onChange={clearFieldError}
                />
                <Field
                  autoComplete="tel"
                  error={errors.phone}
                  label="Phone (include country code)"
                  name="phone"
                  onChange={clearFieldError}
                  placeholder="+91 98765 43210"
                  type="tel"
                />
                <SelectField
                  error={errors.country}
                  label="Country"
                  name="country"
                  onChange={clearFieldError}
                  options={countries}
                  placeholder="Choose a country"
                />
                <SelectField
                  error={errors.system}
                  label="ERP / accounting system"
                  name="system"
                  onChange={(event) => {
                    setSystem(event.currentTarget.value);
                    clearFieldError(event);
                  }}
                  options={accountingSystems}
                  placeholder="Choose a system"
                  value={system}
                />
                {system === "Other" && (
                  <Field
                    error={errors.otherSystem}
                    label="Which system do you use?"
                    name="otherSystem"
                    onChange={clearFieldError}
                  />
                )}
                <SelectField
                  error={errors.annualRevenue}
                  label="Annual revenue"
                  name="annualRevenue"
                  onChange={clearFieldError}
                  options={annualRevenueRanges}
                  placeholder="Choose a range"
                />
                <SelectField
                  error={errors.customerCount}
                  label="Number of customers billed"
                  name="customerCount"
                  onChange={clearFieldError}
                  options={billedCustomerRanges}
                  placeholder="Choose a range"
                />
                <SelectField
                  error={errors.invoiceRange}
                  label="Invoices per month"
                  name="invoiceRange"
                  onChange={clearFieldError}
                  options={invoiceRanges}
                  placeholder="Choose a range"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-ink" htmlFor="message">
                  Message <span className="font-normal text-secondary">(optional)</span>
                </label>
                <textarea
                  className="min-h-28 w-full rounded border border-line px-3 py-2 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  id="message"
                  name="message"
                  onChange={clearFieldError}
                  placeholder="Anything you’d like us to know?"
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
                  <span>I agree to be contacted about Due Nudge</span>
                </label>
                {errors.consent && (
                  <p className="mt-1 text-sm text-red-700" id="consent-error" role="alert">
                    {errors.consent}
                  </p>
                )}
              </div>
              {submitError && (
                <p aria-live="assertive" className="text-sm text-red-700">
                  {submitError}
                </p>
              )}
              <InvisibleTurnstile
                onError={handleCaptchaFailure}
                onStatusChange={handleCaptchaStatus}
                onToken={handleCaptchaToken}
                ref={captchaRef}
                siteKey={captchaSiteKey}
              />
              <Button className="w-full sm:w-auto" disabled={submitting} type="submit">
                {submitting ? "Sending…" : "Book a demo"}
              </Button>
            </form>
          )}
        </Card>
      </Section>
    </>
  );
}

function Field({
  autoComplete,
  error,
  label,
  name,
  onChange,
  placeholder,
  type = "text",
}: {
  autoComplete?: string;
  error?: string;
  label: string;
  name: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
}) {
  const errorId = `${name}-error`;

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-ink" htmlFor={name}>
        {label}
      </label>
      <input
        aria-describedby={error ? errorId : undefined}
        aria-invalid={Boolean(error)}
        aria-required="true"
        autoComplete={autoComplete}
        className="min-h-11 w-full rounded border border-line px-3 py-2 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        id={name}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        required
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

function SelectField({
  error,
  label,
  name,
  onChange,
  options,
  placeholder,
  value,
}: {
  error?: string;
  label: string;
  name: string;
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  options: readonly string[];
  placeholder: string;
  value?: string;
}) {
  const errorId = `${name}-error`;

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-ink" htmlFor={name}>
        {label}
      </label>
      <select
        aria-describedby={error ? errorId : undefined}
        aria-invalid={Boolean(error)}
        aria-required="true"
        className="min-h-11 w-full rounded border border-line bg-white px-3 py-2 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        id={name}
        name={name}
        onChange={onChange}
        required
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
