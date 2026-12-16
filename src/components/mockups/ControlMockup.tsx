import { CircleStop, ShieldCheck } from "lucide-react";

const modes = ["Manual", "Semi-auto", "Autopilot"];

export default function ControlMockup() {
  return (
    <div className="mx-auto flex h-full max-w-lg items-center">
      <div className="w-full rounded border border-line bg-white p-4 sm:p-6">
        <h3 className="mb-3 text-sm font-semibold text-ink">Sending mode</h3>
        <div className="grid grid-cols-3 gap-1 rounded border border-line bg-grey p-1">
          {modes.map((mode) => (
            <span
              className={`flex min-h-9 items-center justify-center rounded px-1 text-[10px] font-medium sm:text-xs ${
                mode === "Semi-auto"
                  ? "bg-white text-brand shadow-subtle"
                  : "text-secondary"
              }`}
              key={mode}
            >
              {mode}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-start gap-3 rounded border border-line bg-grey p-3">
          <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
          <p className="text-xs leading-relaxed text-ink sm:text-sm">
            Amounts above $25,000 <span className="text-secondary">→</span> always
            needs approval
          </p>
        </div>
        <span className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded bg-red px-4 text-xs font-semibold text-white">
          <CircleStop aria-hidden="true" className="size-4" />
          Stop all sending
        </span>
      </div>
    </div>
  );
}
