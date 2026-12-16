import { Mail, MessageCircle } from "lucide-react";

const reminders = [
  {
    customer: "Northwind Distribution Ltd",
    amount: "£18,420.00",
    stage: "Overdue 7",
    channel: "Email",
  },
  {
    customer: "Al Noor Building Supplies LLC",
    amount: "AED 64,750.00",
    stage: "Due today",
    channel: "WhatsApp",
  },
  {
    customer: "Brightline Retail GmbH",
    amount: "€9,860.50",
    stage: "Final notice",
    channel: "Email",
  },
  {
    customer: "Sri Lakshmi Traders",
    amount: "₹4,56,000.00",
    stage: "Overdue 15",
    channel: "WhatsApp",
  },
];

export default function ApprovalQueueMockup() {
  return (
    <div className="h-full overflow-hidden">
      <div className="mb-2 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-ink sm:text-base">Approval queue</h3>
          <p className="text-xs text-secondary">4 reminders to review</p>
        </div>
        <span className="rounded bg-blue-50 px-2 py-1 text-xs font-medium text-brand">
          Today
        </span>
      </div>
      <ul className="divide-y divide-line">
        {reminders.map(({ customer, amount, stage, channel }) => {
          const ChannelIcon = channel === "WhatsApp" ? MessageCircle : Mail;

          return (
            <li
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 py-2 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-x-4 sm:py-3"
              key={customer}
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-ink sm:text-sm">
                  {customer}
                </p>
                <p className="mt-0.5 text-xs text-secondary">{amount}</p>
              </div>
              <span className="row-span-2 inline-flex items-center gap-1.5 text-[11px] text-secondary sm:row-span-1 sm:text-xs">
                <ChannelIcon aria-hidden="true" className="size-3.5 text-brand" />
                {channel}
              </span>
              <span
                className={`col-start-1 row-start-2 w-fit rounded px-2 py-0.5 text-[10px] font-medium sm:col-start-auto sm:row-start-auto sm:text-xs ${
                  stage === "Due today"
                    ? "bg-amber-50 text-amber-800"
                    : "bg-grey text-secondary"
                }`}
              >
                {stage}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
