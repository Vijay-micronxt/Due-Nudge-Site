# Due Nudge marketing site

Static marketing site built with Vite, React, TypeScript, Tailwind CSS, React
Router and Lucide icons.

## Setup

```sh
npm install
npm run dev
npm run build
npm test
```

The production build prerenders each public route into `dist/` with its page
content and route-specific SEO metadata.

Set `VITE_PRODUCT_NAME` in Vercel to change the product name site-wide. This is
applied at build time to visible copy, form text, titles, metadata and structured
data; it defaults to `Due Nudge`.

Set `VITE_SITE_URL` to the canonical site origin in Vercel (for example,
`https://your-domain.example`). The build uses it for canonicals, social URLs,
structured data, the sitemap, robots file and legal-page domain references. If
unset, it temporarily defaults to `https://micronxt.com`.

## ERPNext lead integration

The demo and contact forms submit to the Vercel function at `/api/leads`. It
verifies each Cloudflare Turnstile token server-side, then creates an ERPNext
Lead and adds the enquiry details as a CRM Note. Until the required environment
variables are configured, submissions return an error rather than showing a
false success message.

Configure these variables in Vercel for each environment:

```dotenv
ERPNEXT_URL=https://your-erpnext.example
ERPNEXT_API_KEY=...
ERPNEXT_API_SECRET=...
TURNSTILE_SECRET_KEY=...
VITE_TURNSTILE_SITE_KEY=...
```

For local development, copy `.env.example` to `.env.local` and replace the
placeholders. The example values are deliberately invalid and cannot submit
leads.

Keep ERPNext credentials and the Turnstile secret server-side: do not prefix
them with `VITE_`. Use a dedicated ERPNext API user with permission to create
Lead records. The Turnstile site key is public and is used by the browser.
Run `vercel dev` (with the environment variables configured) to test the API
function locally; `npm run dev` only serves the Vite frontend.

## Remaining TODOs and placeholders

- Configure and verify the ERPNext and Turnstile environment variables in
  Vercel before enabling lead capture in production.
- Confirm each connector's availability for the customer's system, edition and
  region during a demo.
- Replace sample product mock-up data only with approved, verified product data.
- Confirm leadership names, titles, photos and permission before
  enabling `SHOW_TEAM`.
- Publish the Privacy Policy before the contact form goes live.
- Add testimonial quotes, names, titles, companies and permission, plus approved
  customer logos and verified results, before enabling social proof.
- Customer-language reminders need confirmed product scope before they are
  described as available.
