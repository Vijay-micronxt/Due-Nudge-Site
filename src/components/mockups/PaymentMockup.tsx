import { ArrowUpRight, CircleCheck, X } from "lucide-react";

export default function PaymentMockup() {
  return (
    <div className="relative mx-auto flex h-full max-w-sm items-center">
      <div className="w-full rounded border border-line bg-white p-4 sm:p-5">
        <p className="text-xs font-medium text-secondary">Invoice payment</p>
        <h3 className="mt-3 text-sm font-semibold text-ink sm:text-base">
          Brightline Retail GmbH
        </h3>
        <p className="mt-1 text-xs text-secondary">INV-2026-0877</p>
        <p className="mt-4 text-2xl font-semibold text-ink">€9,860.50</p>
        <span className="mt-4 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded bg-brand px-3 text-xs font-semibold text-white">
          Pay securely
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </span>
        <div className="mt-4 flex items-center gap-2 rounded border border-green/20 bg-green-50 px-3 py-2">
          <CircleCheck aria-hidden="true" className="size-4 shrink-0 text-green" />
          <span className="text-xs font-semibold text-green">Paid</span>
        </div>
      </div>
      <div className="absolute bottom-1 right-0 flex items-center gap-2 rounded border border-line bg-white px-3 py-2 text-xs font-medium text-ink sm:right-2">
        <CircleCheck aria-hidden="true" className="size-4 text-green" />
        Reminders stopped
        <X aria-hidden="true" className="size-3.5 text-secondary" />
      </div>
    </div>
  );
}
