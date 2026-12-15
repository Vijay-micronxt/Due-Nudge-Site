# Due Nudge marketing site

Static marketing site built with Vite, React, TypeScript, Tailwind CSS, React
Router and Lucide icons.

## Setup

```sh
npm install
npm run dev
npm run build
```

## Demo form endpoint

Set `VITE_DEMO_FORM_ENDPOINT` in a local `.env.local` file to the URL that
accepts demo requests as JSON:

```dotenv
VITE_DEMO_FORM_ENDPOINT=https://your-crm.example/api/demo
```

If the variable is unset, the demo form logs the submission in the browser
console and displays its success state. CRM integration remains a TODO.

## Remaining TODOs and placeholders

- Connect the demo form to the CRM by configuring `VITE_DEMO_FORM_ENDPOINT`.
- Replace `[Price]`, `[Plan details to be added]` and `[Plan details]` with
  approved pricing and plan information.
- Replace `[Customer quote to be added]`, `[Name, Company]` and the `[x]` result
  metrics with verified customer proof and results.
- Replace mock-up placeholders such as `[Customer name]`, `[Amount]`,
  `[Invoice number]`, `[Balance]`, `[Due date]`, `[Date]`,
  `[invoice count]` and `[Group]` with approved product data. Dashboard figures
  marked “Sample data” are illustrative.
- Add approved content for the About, Contact, Privacy and Terms pages; each
  currently has a visible TODO placeholder.
- Tally, Busy, Zoho Books, Odoo and custom ERP connections are marked
  “Coming soon”. Customer-language reminders are also marked “Coming soon”.
- Add real customer logos only after approval; the placeholder row is currently
  commented out.
