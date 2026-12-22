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

## Demo form endpoint

Set `VITE_DEMO_FORM_ENDPOINT` in a local `.env.local` file to the URL that
accepts demo requests as JSON:

```dotenv
VITE_DEMO_FORM_ENDPOINT=https://your-crm.example/api/demo
```

If the variable is unset, the demo form logs the submission in the browser
console and displays its success state. CRM integration remains a TODO.

## Contact form and CAPTCHA

Set `VITE_CONTACT_FORM_ENDPOINT` to the URL that accepts contact requests as
JSON, and `VITE_TURNSTILE_SITE_KEY` to the public site key for the Cloudflare
Turnstile invisible widget. The same key can be used by the demo and contact
forms. Each endpoint must verify the submitted `captchaToken` with Cloudflare
before accepting a request. Without an endpoint, the contact form logs a sample
submission to the browser console.

## Remaining TODOs and placeholders

- Connect the demo form to the CRM by configuring `VITE_DEMO_FORM_ENDPOINT`.
- Configure `VITE_CONTACT_FORM_ENDPOINT`, `VITE_TURNSTILE_SITE_KEY` and
  server-side Cloudflare Turnstile token verification before enabling the
  contact form in production.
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
