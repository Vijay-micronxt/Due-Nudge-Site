import { CheckCheck, FileText } from "lucide-react";

export default function WhatsAppMockup() {
  return (
    <div className="mx-auto flex h-full max-w-[19rem] items-center">
      <div className="w-full rounded border border-ink/20 bg-grey p-3">
        <div className="mb-3 flex items-center gap-2">
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-green-50 text-green">
            <span aria-hidden="true" className="size-2 rounded-full bg-green" />
          </span>
          <div>
            <p className="text-xs font-semibold text-ink">Customer conversation</p>
            <p className="text-[10px] text-secondary">WhatsApp</p>
          </div>
        </div>
        <div className="rounded border border-line bg-white p-3">
          <p className="text-xs leading-relaxed text-ink sm:text-sm">
            Dear Al Noor Building Supplies, a friendly reminder that 2 invoices
            totalling AED 64,750.00 fall due today (INV-2026-1184, INV-2026-1191)…
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex min-h-9 items-center rounded bg-brand px-3 text-xs font-semibold text-white">
              Pay now
            </span>
            <span className="inline-flex min-h-8 items-center gap-1 rounded bg-grey px-2 text-[10px] text-secondary">
              <FileText aria-hidden="true" className="size-3.5" />
              Statement.pdf
            </span>
          </div>
          <p className="mt-2 flex items-center justify-end gap-1 text-[10px] text-secondary">
            10:30
            <CheckCheck aria-label="Read" className="size-4 text-brand" />
          </p>
        </div>
      </div>
    </div>
  );
}
