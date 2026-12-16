export const SHOW_SOCIAL_PROOF = false;
// TODO: add real names, titles, photos and permission before enabling the team section.
export const SHOW_TEAM = false;

export const connectorAvailabilityNote =
  "Connector availability depends on your system, edition and region — confirm yours in a demo.";

export const integrationGroups = [
  {
    title: "Enterprise ERP",
    systems: [
      {
        name: "Microsoft Dynamics 365 (Business Central / Finance)",
        demoSystem: "Microsoft Dynamics 365",
      },
      { name: "Oracle NetSuite", demoSystem: "Oracle NetSuite" },
      { name: "Sage (Intacct / X3 / 200)", demoSystem: "Sage" },
      { name: "SAP Business One", demoSystem: "SAP Business One" },
      { name: "Odoo", demoSystem: "Odoo" },
    ],
  },
  {
    title: "Accounting systems",
    systems: [
      { name: "Zoho Books", demoSystem: "Zoho Books" },
      { name: "Tally", demoSystem: "Tally" },
      { name: "Busy", demoSystem: "Busy" },
      { name: "ERPNext", demoSystem: "ERPNext" },
    ],
  },
  {
    title: "Custom / in-house ERP",
    systems: [
      { name: "Custom / in-house ERP", demoSystem: "Custom / in-house" },
    ],
  },
] as const;

export const demoSystemOptions = [
  "Microsoft Dynamics 365",
  "Oracle NetSuite",
  "Sage",
  "SAP Business One",
  "Odoo",
  "Zoho Books",
  "Tally",
  "Busy",
  "ERPNext",
  "Custom / in-house",
  "Other",
] as const;
