import { lazy, type ComponentType } from "react";
import ApprovalQueueMockup from "../components/mockups/ApprovalQueueMockup";

const WhatsAppMockup = lazy(() => import("../components/mockups/WhatsAppMockup"));
const PaymentMockup = lazy(() => import("../components/mockups/PaymentMockup"));
const AccuracyMockup = lazy(() => import("../components/mockups/AccuracyMockup"));
const RepliesMockup = lazy(() => import("../components/mockups/RepliesMockup"));
const ControlMockup = lazy(() => import("../components/mockups/ControlMockup"));
const DashboardMockup = lazy(() => import("../components/mockups/DashboardMockup"));
const IntegrationsMockup = lazy(
  () => import("../components/mockups/IntegrationsMockup"),
);

export type HeroSlide = {
  title: string;
  text: string;
  href: string;
  Mockup: ComponentType;
};

export const heroSlides: HeroSlide[] = [
  {
    title: "Reminders that run themselves",
    text: "Every morning Due Nudge finds what's due and overdue and prepares the right reminder for each customer.",
    href: "/features#reminders",
    Mockup: ApprovalQueueMockup,
  },
  {
    title: "Reach customers on WhatsApp",
    text: "Approved templates, statement PDFs and read receipts — on the app your customers actually open.",
    href: "/whatsapp",
    Mockup: WhatsAppMockup,
  },
  {
    title: "Paid in one tap",
    text: "Every reminder can carry a secure pay link to your own gateway. Reminders stop the moment payment lands.",
    href: "/features#payments",
    Mockup: PaymentMockup,
  },
  {
    title: "Never chase a paid invoice",
    text: "Balances are re-checked from your ERP seconds before sending. Credits and part-payments are counted first.",
    href: "/security#accuracy",
    Mockup: AccuracyMockup,
  },
  {
    title: "Replies understood, promises tracked",
    text: "'We'll pay Friday' becomes a promise with a date. Disputes pause chasing and go to the right person.",
    href: "/features#replies",
    Mockup: RepliesMockup,
  },
  {
    title: "You stay in control",
    text: "Manual, semi-automatic or autopilot — with approvals for big amounts, dry-run rehearsals and a one-click stop.",
    href: "/security#control",
    Mockup: ControlMockup,
  },
  {
    title: "See cash coming in",
    text: "Know what's due, promised and at risk — and which reminders actually work.",
    href: "/features#reports",
    Mockup: DashboardMockup,
  },
  {
    title: "Connects with the ERP you already run",
    text: "Microsoft Dynamics 365, NetSuite, Sage, SAP Business One, Odoo, Zoho Books, Tally, ERPNext and in-house ERPs.",
    href: "/integrations",
    Mockup: IntegrationsMockup,
  },
];
