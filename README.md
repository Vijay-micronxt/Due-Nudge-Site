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
- Confirm each connector's availability for the customer's system, edition and
  region during a demo.
- Replace sample product mock-up data only with approved, verified product data.
- Add approved About, Contact, Privacy and Terms page content before launch.
- Add testimonial quotes, names, titles, companies and permission, plus approved
  customer logos and verified results, before enabling social proof.
- Customer-language reminders need confirmed product scope before they are
  described as available.
