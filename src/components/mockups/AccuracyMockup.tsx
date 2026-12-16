import { BadgeCheck, CircleCheck } from "lucide-react";

const checks = [
  "Outstanding re-checked",
  "Credit note £2,000 applied",
  "Amount matches ERP",
  "Ready to send",
];

export default function AccuracyMockup() {
  return (
    <div className="mx-auto flex h-full max-w-lg items-center">
      <div className="w-full rounded border border-line bg-white p-4 sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="inline-flex size-9 items-center justify-center rounded bg-blue-50 text-brand">
            <BadgeCheck aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-ink">Pre-send checks</h3>
            <p className="text-xs text-secondary">Balance verified against ERP</p>
          </div>
        </div>
        <ol className="space-y-3">
          {checks.map((check) => (
            <li
              className="flex min-h-10 items-center gap-3 rounded border border-line px-3 py-2"
              key={check}
            >
              <CircleCheck aria-hidden="true" className="size-4 shrink-0 text-green" />
              <span className="text-xs font-medium text-ink sm:text-sm">{check}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
