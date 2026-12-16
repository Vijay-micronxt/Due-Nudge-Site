const systems = [
  "Microsoft Dynamics 365",
  "NetSuite",
  "Sage",
  "SAP Business One",
  "Odoo",
  "Zoho Books",
  "Tally",
  "ERPNext",
  "In-house ERP",
];

export default function IntegrationsMockup() {
  return (
    <div className="mx-auto flex h-full max-w-lg flex-col items-center justify-center">
      <div className="relative mb-5 rounded border border-brand bg-blue-50 px-5 py-2.5 text-sm font-semibold text-brand">
        Due Nudge
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-full h-3 w-px -translate-x-1/2 bg-brand/40"
        />
      </div>
      <div className="relative w-full pt-3">
        <span
          aria-hidden="true"
          className="absolute left-[10%] right-[10%] top-0 h-px bg-line"
        />
        <div className="grid grid-cols-2 gap-x-2 gap-y-2 sm:grid-cols-3 sm:gap-3">
          {systems.map((system) => (
            <div className="relative pt-2" key={system}>
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 bg-line"
              />
              <span className="flex min-h-9 items-center justify-center rounded border border-line bg-white px-1.5 py-1 text-center text-[9px] font-medium leading-tight text-ink sm:min-h-10 sm:px-2 sm:text-[10px]">
                {system}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
