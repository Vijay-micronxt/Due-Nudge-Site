export type ErpLandingPage = {
  slug: string;
  system: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  audience: string;
  workflow: string;
  demoPrompt: string;
};

export const erpLandingPages: ErpLandingPage[] = [
  {
    slug: "erpnext",
    system: "ERPNext",
    title: "Accounts Receivable Automation for ERPNext",
    description:
      "Explore accounts receivable automation for ERPNext: invoice reminders, secure payment links and verified payment updates inside your ERPNext environment. Confirm your version and deployment.",
    heading: "Accounts receivable automation for ERPNext",
    intro:
      "Due Nudge is designed to run as an app in your ERPNext environment. Give your finance team a consistent way to prepare, approve and automate invoice follow-up without moving receivables into a separate system.",
    audience:
      "For finance teams managing customer accounts, invoices, credit notes, advances and payments in ERPNext, the ERP remains the source of truth for balances and collection activity.",
    workflow:
      "Due Nudge scans open receivables, applies recorded credits and payments, and checks the balance again before sending. Configure reminder stages and approval modes, then use gateway-confirmed payments to create a Payment Entry and stop further chasing.",
    demoPrompt:
      "Tell us your ERPNext version, hosting arrangement, company structure and payment gateway. We'll review how Due Nudge fits your environment and confirm the setup before implementation.",
  },
  {
    slug: "microsoft-dynamics-365",
    system: "Microsoft Dynamics 365",
    title: "Accounts Receivable Automation for Dynamics 365",
    description:
      "Explore invoice reminders, approvals and pay-by-link workflows for Microsoft Dynamics 365 Business Central or Finance. Confirm connector availability by edition and region.",
    heading: "Accounts receivable reminders for Microsoft Dynamics 365",
    intro:
      "Give finance teams using Dynamics 365 a more consistent way to follow up on unpaid invoices. Due Nudge prepares approved reminders using receivables data from your system and can include a secure payment link.",
    audience:
      "Whether your team works in Business Central or Dynamics 365 Finance, your ERP remains the source of truth for customer balances, invoices, credits and payments.",
    workflow:
      "Review how customer and invoice data can be used to prepare reminders, how approvals fit your existing process, and how payment updates can stop further chasing.",
    demoPrompt:
      "Tell us whether you use Business Central or Dynamics 365 Finance, along with your edition and region. We’ll confirm a suitable connection approach before proposing implementation.",
  },
  {
    slug: "oracle-netsuite",
    system: "Oracle NetSuite",
    title: "Accounts Receivable Automation for Oracle NetSuite",
    description:
      "Explore invoice reminders, payment links and collections controls for Oracle NetSuite teams. Connector availability depends on your configuration and region.",
    heading: "Invoice reminders and collections for Oracle NetSuite",
    intro:
      "Make invoice follow-up more consistent without asking finance to work from a second set of balances. Due Nudge prepares approved reminders from receivables information in your NetSuite environment.",
    audience:
      "For finance teams managing customer accounts, invoice due dates, credits and payments in NetSuite, the goal is a clear reminder workflow while your ERP remains the financial record.",
    workflow:
      "Discuss which NetSuite entities and receivables data are relevant, how reminders should be approved, and how gateway-confirmed payments should flow back to your books.",
    demoPrompt:
      "Share the NetSuite edition, account configuration and operating regions you use. We’ll confirm connector availability and the appropriate data flow in a demo.",
  },
  {
    slug: "sage",
    system: "Sage",
    title: "Accounts Receivable Automation for Sage",
    description:
      "See how Due Nudge can support invoice follow-up for Sage teams. Discuss your Sage product, edition and region to confirm connector availability.",
    heading: "Accounts receivable follow-up for Sage",
    intro:
      "Help your finance team follow up on overdue invoices with consistent, approved reminders. Due Nudge is designed to work from receivables information in your accounting system rather than duplicate balances in spreadsheets.",
    audience:
      "Sage covers different products and editions, including Intacct, X3 and Sage 200. The right connection depends on the system and environment your organization runs.",
    workflow:
      "Review how invoice balances, credit notes and payments should inform reminders; choose who approves messages; and discuss secure pay links through your own gateway account.",
    demoPrompt:
      "Tell us which Sage product and edition you use, plus your region. We’ll confirm the available connector or an appropriate connection approach.",
  },
  {
    slug: "sap-business-one",
    system: "SAP Business One",
    title: "Accounts Receivable Automation for SAP Business One",
    description:
      "Explore controlled invoice reminders and pay-by-link workflows for teams using SAP Business One. Confirm connection options for your deployment and region.",
    heading: "Invoice reminders for SAP Business One teams",
    intro:
      "Give finance teams a structured way to prepare and approve customer payment reminders using receivables data from SAP Business One, while keeping the ERP as the source of truth.",
    audience:
      "For distributors, manufacturers and other businesses managing trade receivables in SAP Business One, reminders can reflect due dates, outstanding balances and recorded credits.",
    workflow:
      "Map the customer, invoice, credit and payment information relevant to collections; decide where approvals are needed; and review how confirmed payments stop further reminders.",
    demoPrompt:
      "Share details about your SAP Business One deployment, localization and region. We’ll confirm the connection options and scope before implementation.",
  },
  {
    slug: "odoo",
    system: "Odoo",
    title: "Accounts Receivable Automation for Odoo",
    description:
      "Explore approved invoice reminders, customer replies and secure payment links for Odoo teams. Confirm connector availability for your version and region.",
    heading: "Accounts receivable reminders for Odoo",
    intro:
      "Use a more consistent process for customer invoice follow-up while your team continues to manage accounting records in Odoo. Due Nudge prepares reminders for review and can include a secure pay link.",
    audience:
      "For businesses using Odoo accounting to manage customers, invoices, credits and payments, collections workflows should respect the balances already recorded in the system.",
    workflow:
      "Discuss your Odoo version and deployment, the receivables data needed for reminders, who reviews messages, and how confirmed payments should be reconciled.",
    demoPrompt:
      "Tell us your Odoo version, hosting arrangement and region. We’ll confirm whether a connector or another suitable connection approach is available.",
  },
];
