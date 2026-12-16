const stats = [
  { label: "Total due", value: "$2,480,600" },
  { label: "Collected this month", value: "$1,126,300" },
  { label: "Promised", value: "$214,900" },
  { label: "At risk", value: "$96,450" },
];

const aging = [
  { label: "0–30", value: "$1.21M", height: "h-10 sm:h-14" },
  { label: "31–60", value: "$640K", height: "h-7 sm:h-10" },
  { label: "61–90", value: "$390K", height: "h-5 sm:h-8" },
  { label: "90+", value: "$240K", height: "h-4 sm:h-6" },
];

export default function DashboardMockup() {
  return (
    <div className="h-full overflow-hidden">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h3 className="text-[10px] font-semibold text-ink sm:text-xs">
          Collections overview
        </h3>
        <div
          aria-label="Sample currency switcher, USD selected"
          className="inline-flex items-center gap-1 rounded border border-line bg-grey p-0.5 text-[8px] font-semibold"
          role="group"
        >
          {["USD", "EUR", "INR"].map((currency) => (
            <span
              aria-current={currency === "USD" ? "true" : undefined}
              className={`rounded px-1.5 py-0.5 ${
                currency === "USD" ? "bg-white text-brand" : "text-secondary"
              }`}
              key={currency}
            >
              {currency}
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {stats.map(({ label, value }) => (
          <div className="min-w-0 rounded border border-line p-2" key={label}>
            <p className="truncate text-[9px] text-secondary sm:text-[10px]">{label}</p>
            <p className="mt-1 truncate text-xs font-semibold text-ink sm:text-sm">
              {value}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
        <div className="rounded border border-line p-3">
          <h3 className="mb-2 text-[10px] font-semibold text-ink sm:text-xs">
            Invoice aging
          </h3>
          <div className="flex h-20 items-end justify-around gap-2 sm:h-24">
            {aging.map(({ label, value, height }) => (
              <div
                className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1"
                key={label}
              >
                <span className="whitespace-nowrap text-[8px] text-secondary sm:text-[9px]">
                  {value}
                </span>
                <span
                  aria-hidden="true"
                  className={`w-full max-w-9 rounded-t bg-brand ${height}`}
                />
                <span className="text-[8px] text-secondary sm:text-[9px]">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded border border-line p-3">
          <h3 className="text-[10px] font-semibold text-ink sm:text-xs">DSO trend</h3>
          <svg
            aria-label="DSO trend: 58, 49 and 43 days over three quarters"
            className="mt-1 h-16 w-full sm:h-20"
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
          <div className="grid grid-cols-3 text-center text-[8px] text-secondary sm:text-[9px]">
            <span>58 days</span>
            <span>49 days</span>
            <span>43 days</span>
          </div>
        </div>
      </div>
    </div>
  );
}
