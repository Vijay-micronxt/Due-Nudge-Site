import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

type ButtonProps = {
  to?: string;
  variant?: "primary" | "secondary";
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
};

const buttonStyles =
  "inline-flex min-h-11 items-center justify-center rounded border px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export function Button({
  children,
  className = "",
  disabled,
  onClick,
  to,
  type = "button",
  variant = "primary",
}: ButtonProps) {
  const variantStyles =
    variant === "primary"
      ? "border-brand bg-brand text-white hover:bg-brand-hover"
      : "border-brand bg-white text-brand hover:bg-blue-50";
  const styles = `${buttonStyles} ${variantStyles} ${className}`;

  if (to) {
    return (
      <Link className={styles} onClick={onClick} to={to}>
        {children}
      </Link>
    );
  }

  return (
    <button className={styles} disabled={disabled} onClick={onClick} type={type}>
      {children}
    </button>
  );
}

type SectionProps = HTMLAttributes<HTMLElement> & {
  variant?: "white" | "grey";
  children: ReactNode;
};

export function Section({
  children,
  className = "",
  variant = "white",
  ...props
}: SectionProps) {
  return (
    <section
      className={`px-5 py-section sm:px-8 ${variant === "grey" ? "bg-grey" : "bg-white"} ${className}`}
      {...props}
    >
      <div className="mx-auto w-full max-w-content">{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`mb-8 max-w-2xl ${className}`}>
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-semibold leading-tight text-ink sm:text-3xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-secondary">{subtitle}</p>}
    </div>
  );
}

export function IconBadge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex size-10 items-center justify-center rounded bg-blue-50 text-brand [&>svg]:size-5 ${className}`}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded border border-line bg-white p-6 transition-shadow hover:shadow-subtle ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function StatusBadge({
  status,
}: {
  status: "Available" | "Coming soon";
}) {
  const available = status === "Available";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
        available ? "bg-green-50 text-green-800" : "bg-grey text-secondary"
      }`}
    >
      {available && <span aria-hidden="true" className="size-2 rounded-full bg-green" />}
      {status}
    </span>
  );
}
