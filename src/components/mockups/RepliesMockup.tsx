import { AlertCircle, CalendarCheck } from "lucide-react";

export default function RepliesMockup() {
  return (
    <div className="mx-auto flex h-full max-w-lg items-center">
      <div className="w-full space-y-3">
        <div className="ml-auto max-w-[90%] rounded border border-line bg-white p-3 sm:p-4">
          <p className="text-xs text-ink sm:text-sm">We&apos;ll transfer on Friday</p>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded bg-blue-50 px-2 py-1 text-[10px] font-semibold text-brand sm:text-xs">
            <CalendarCheck aria-hidden="true" className="size-3.5" />
            Promise to pay · Fri 19 Dec
          </span>
        </div>
        <div className="mr-auto max-w-[90%] rounded border border-line bg-white p-3 sm:p-4">
          <p className="text-xs text-ink sm:text-sm">
            Invoice 1191 has a pricing error
          </p>
          <span className="mt-2 inline-flex flex-wrap items-center gap-1.5 rounded bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-800 sm:text-xs">
            <AlertCircle aria-hidden="true" className="size-3.5" />
            Dispute · assigned to Priya (Finance)
          </span>
        </div>
      </div>
    </div>
  );
}
