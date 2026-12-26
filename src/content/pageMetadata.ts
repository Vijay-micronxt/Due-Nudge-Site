/// <reference types="vite/client" />

import { erpLandingPages } from "./erpLandingPages";

export const productName =
  import.meta.env?.VITE_PRODUCT_NAME?.trim() || "Due Nudge";

export const siteUrl = (
  import.meta.env?.VITE_SITE_URL?.trim() || "https://micronxt.com"
).replace(/\/+$/, "");

export const sitePages = [
  { path: "/", title: "Accounts Receivable Automation", description: "Automate ERP-connected invoice reminders on WhatsApp and email with approvals, secure pay links and automatic payment updates." },
  { path: "/features", title: "Accounts Receivable Software Features", description: "Explore automated reminders, WhatsApp and email messaging, secure pay links, reply tracking, approvals and collections reporting." },
  { path: "/integrations", title: "ERP and Accounting Integrations", description: "Explore Due Nudge workflows for ERPNext, Microsoft Dynamics 365, NetSuite, Sage, SAP Business One, Odoo and other accounting systems. Confirm setup for your edition and region." },
  { path: "/how-it-works", title: "How Accounts Receivable Automation Works", description: "See how daily invoice checks, configurable reminder rules, payment links and verified ERP updates automate accounts receivable follow-up." },
  { path: "/whatsapp", title: "WhatsApp Invoice Reminders", description: "Send approved invoice reminders and secure payment links on WhatsApp, with customer controls and delivery receipts." },
  { path: "/security", title: "ERP Payment Reminder Security", description: "Review Due Nudge safeguards for ERP-connected collections, payment verification, access controls, GDPR and India's DPDP responsibilities." },
  { path: "/pricing", title: "Due Nudge Pricing", description: "Compare Growth, Business and Enterprise options and discuss the right Due Nudge plan for your collections workflow." },
  { path: "/demo", title: "Book an Accounts Receivable Demo", description: "Book a tailored Due Nudge demo for your ERP, invoice volume and accounts receivable workflow." },
  { path: "/about", title: "About Due Nudge and MicroNXT", description: "Learn how MicroNXT built Due Nudge to improve accounts receivable collections with accurate, controlled reminders." },
  { path: "/contact", title: "Contact Due Nudge", description: "Contact the Due Nudge team about integrations, pricing, security or a product demonstration." },
  { path: "/privacy", title: "Privacy Policy", description: "Read how MicroNXT Solution Private Limited collects, uses and protects personal data in Due Nudge and on this website." },
  { path: "/terms", title: "Website Terms of Use", description: "Review the terms that apply to use of the Due Nudge website." },
] as const;

export type PageMetadata = {
  path: string;
  title: string;
  description: string;
};

export function getPageMetadata(pathname: string): PageMetadata | undefined {
  const staticPage = sitePages.find((page) => page.path === pathname);
  if (staticPage) return staticPage;

  const erpPage = erpLandingPages.find(
    ({ slug }) => pathname === `/integrations/${slug}`,
  );
  if (!erpPage) return undefined;

  return {
    path: `/integrations/${erpPage.slug}`,
    title: erpPage.title,
    description: erpPage.description,
  };
}

export const publicRoutes = [
  ...sitePages.map(({ path }) => path),
  ...erpLandingPages.map(({ slug }) => `/integrations/${slug}`),
];
