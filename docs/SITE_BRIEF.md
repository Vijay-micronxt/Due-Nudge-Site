# Due Nudge marketing site: build brief for GitHub Copilot

How to use this file:
1. Create an empty repository, add this file as `docs/SITE_BRIEF.md`, and open it in VS Code.
2. In Copilot Chat (Agent mode), send: "Read docs/SITE_BRIEF.md. Do Step 1 only, then stop and
   summarise what you built."
3. Check the result in the browser (`npm run dev`). Fix anything with short follow-ups, commit,
   then ask for the next step. One step at a time keeps mistakes small.

---

## Product context (applies to every step)

**Due Nudge** is accounts-receivable collections software. It connects to a company's
accounting system or ERP, finds unpaid invoices every morning and sends payment reminders on
WhatsApp and email, with approval, the company's own wording and numbers taken only from the
accounting system.

- **Audience:** owners, finance heads and credit controllers at small and mid-size distributors,
  manufacturers and traders. First in India, then the Gulf and Europe.
- **Goal of the site:** book demos.
- **Integrations:** ERPNext is **available now**. Tally, Busy, Zoho Books, Odoo and custom or
  in-house ERPs are **coming soon**. Show product names as plain text, never their logos.
- **Honesty rules:**
  - Never invent customer names, logos, quotes, percentages, customer counts, awards or prices.
  - Use visible bracketed placeholders instead, such as `[Price]` and `[Customer quote to be added]`.
  - Label sample figures "Sample data".

## Visual style (applies to every step)

A clean business-software look. Do not use Zoho's name, logo, illustrations or copy.

- **Backgrounds:** white, with light grey `#F5F7FA` for alternate sections. Thin `#E4E7EC` borders.
- **One primary colour:** blue `#0B5FD9`, hover `#094FB5`. Status accents, used sparingly:
  - green `#12A150` for paid or available;
  - amber `#F59E0B` for due soon;
  - red `#E5484D` for overdue.
- **Type:** Inter, from Google Fonts.
  - Headings semibold. Body 16px, line-height 1.6.
  - Text `#1F2937`, secondary text `#6B7280`.
- **Cards and buttons:**
  - Corners nearly square: 4px radius.
  - Flat cards with a 1px border and no heavy shadows. A subtle shadow on hover only.
  - Buttons: solid blue primary, and white with a blue border secondary. Semibold, 40–44px tall.
- **Icons and visuals:**
  - Lucide line icons, 20px, inside small tinted squares.
  - Product visuals are HTML/CSS mock-ups, never stock photos of people.
- **Layout:** max content width 1200px, with generous section spacing.
- **Accessibility:** semantic HTML, visible focus rings, AA colour contrast, no horizontal scroll at 375px wide.

## Tech

- Vite, React and TypeScript, with Tailwind CSS, shadcn/ui, React Router and lucide-react.
- Static site, with no backend in this repository.
- **Demo form submissions:** POST JSON to the URL in the `VITE_DEMO_FORM_ENDPOINT` environment
  variable. If it isn't set, log the submission to the console and still show the success state.
  Leave a TODO to connect the CRM.
- `npm run build` must pass with no TypeScript errors.

---

## Step 1: design system and page shell

Build only the design system and the empty page shell. No page content yet.

- Tailwind theme tokens for the colours, font, radius and spacing above.
- Reusable components:
  - Button (primary and secondary)
  - Section (white or grey variant)
  - SectionHeading (eyebrow, title, subtitle)
  - IconBadge
  - Card
  - StatusBadge ("Available" with a green dot, "Coming soon" in grey)
- **Top nav:** sticky, white, with a thin bottom border.
  - Wordmark "Due Nudge" with a small bell-with-check icon.
  - Links: Features, Integrations, How it works, Pricing, Security.
  - A "Sign in" text link to `https://main.d1akbqgee68xji.amplifyapp.com`.
  - A primary "Book a demo" button.
  - A slide-down menu on mobile.
- **Footer:**
  - Four columns: Product, Integrations, Company, Legal.
  - The line "Works with your accounting system".
  - © Due Nudge.
- **Routes,** with placeholder headings only: `/`, `/features`, `/integrations`,
  `/how-it-works`, `/whatsapp`, `/security`, `/pricing`, `/demo`, `/about`, `/contact`,
  `/privacy`, `/terms`.

**Check:** colours, font, buttons, cards, nav and footer, on desktop and mobile.

## Step 2: hero and "works with" strip (Home)

1. **Hero**, in two columns on desktop and stacked on mobile:
   - H1: "Get paid on time, without the awkward follow-ups."
   - Subtitle: "Due Nudge reads your invoices from your accounting system every morning and sends
     the right reminder on WhatsApp or email — with your approval, your wording and your numbers."
   - Buttons: "Book a demo" (primary, to `/demo`) and "See how it works" (secondary, to `/how-it-works`).
   - On the right, an HTML/CSS mock-up of an "Approval queue" panel with three reminder rows. Each row has:
     - a customer name;
     - an amount in ₹, for example ₹45,600.00;
     - a stage badge (Due today, Overdue 7 or Final notice);
     - a small WhatsApp or email icon;
     - an "Approve" button.
2. **Strip on grey,** titled "Works with your accounting system":
   - Text badges: ERPNext with StatusBadge "Available"; Tally, Busy, Zoho Books, Odoo and Custom ERP
     with "Coming soon".
   - A link "See integrations →" to `/integrations`.
   - A second line: "WhatsApp Business API · Razorpay · Paytm · Mswipe".
   - A commented-out placeholder row "Customer logos (add real ones later)".

## Step 3: problem → outcome, and how it works

1. **"Why teams switch":** three cards, each a problem with an arrow to the outcome:
   - "Chasing eats your week" → "Reminders run themselves"
   - "Customers ignore email" → "Reach them on WhatsApp"
   - "Paid invoices still get chased" → "Stops the moment they pay"
2. **"How it works":** four numbered steps joined by a thin line (vertical on mobile):
   1. Connect your accounting system. ERPNext today; Tally, Busy, Zoho Books, Odoo and custom
      ERPs coming soon. Due Nudge reads customers, invoices and payments, and you keep working
      where you already do.
   2. Pick your reminder stages, from 3 days before the due date to a final notice, per
      customer group.
   3. Review the queue: approve, edit or reject, or let trusted reminders go out on their own.
   4. Get paid. Pay-now links, and reminders stop as soon as the payment is recorded in your system.
3. Build the `/how-it-works` page with the same four steps, each expanded into a short paragraph
   and a small mock-up.

## Step 4: feature tabs (Home)

An interactive "Features" section.
- **Layout:** tabs on the left, vertical on desktop and horizontally scrolling chips on mobile.
  The right side shows the selected tab's bullets and a matching mock-up.
- **Accessibility:** keyboard-accessible with the arrow keys, with proper aria attributes.

1. **Finds who to chase**
   - Daily scan of unpaid invoices.
   - Reminder stages from pre-due to final notice.
   - Rules per customer group.
   - Instalment-aware.
   - Credit notes and advances subtracted before asking.
   - Mock-up: an aging list with due and overdue badges.
2. **Reaches them where they read**
   - WhatsApp with Meta-approved templates.
   - Statement PDF attached.
   - Email when WhatsApp isn't possible.
   - Delivery and read receipts.
   - Mock-up: a chat bubble with ticks.
3. **Makes paying easy**
   - A secure, exact-amount Pay-by-link in every invoice reminder.
   - One link per invoice through Razorpay, Paytm or Mswipe.
   - UPI, cards, net banking and supported wallets, based on the gateway.
   - Links appear on WhatsApp and as a Pay column in email.
   - Balances are rechecked after part payments and credit notes.
   - Old links close when amounts change or invoices settle.
   - Thank-you message after payment.
   - Gateway-confirmed payments post once to the ERP as a Payment Entry.
   - Hourly reconciliation closes missed notifications and delivery gaps.
   - Mock-up: a pay page card.
4. **Understands replies**
   - Reads "paid yesterday", "will pay Friday" and "wrong amount".
   - Tracks promises to pay.
   - Pauses chasing on disputes.
   - Mock-up: a reply tagged "Promise to pay: 19 Dec".
5. **Keeps you in control**
   - Approval queue.
   - Manual, Semi-auto or Autopilot.
   - Dry-run rehearsal.
   - One-click stop all sending.
   - Full audit trail.
   - Mock-up: a mode switcher and a red "Stop all sending" button.

## Step 5: WhatsApp spotlight and safety (Home, plus `/whatsapp`)

1. **WhatsApp spotlight**
   - On the left, a phone mock-up with a polite reminder bubble: "Dear Sri Lakshmi Traders, This is a
     friendly reminder that 2 invoice(s) amounting to ₹45,600.00 fall due on 15-12-2026…".
     Below it, a "Pay now" button and a PDF chip "Statement.pdf".
   - On the right, the heading "Reminders on the app your customers actually open", with these bullets:
     - Meta-approved templates.
     - Customers opt in and can reply STOP.
     - Quiet hours and holidays respected.
     - At most one reminder a day.
   - A "Learn more" link to `/whatsapp`.
2. **"Automation you can trust":** six cards in a 3×2 grid:
   - Dry run: rehearse without sending.
   - Stop all sending: one click.
   - Approval for large amounts.
   - Never chases a paid invoice: the balance is re-checked before every send.
   - Numbers come only from your accounting system, never typed or made up by AI.
   - Every message logged with who approved it.
3. Build `/whatsapp` from the same content, expanded, plus a short "How templates work" explainer:
   create the template in WhatsApp Business → Meta approves it → Due Nudge fills in names,
   amounts and dates.

## Step 6: reports, FAQ and closing call to action (Home)

1. **Reports preview**
   - A dashboard mock-up with four stat cards (Total due, Collected this month, Promised, At risk),
     using sample ₹ figures labelled "Sample data".
   - An aging bar chart (0–30, 31–60, 61–90, 90+ days) and a small DSO trend line.
   - Bullets beside it:
     - Reminder effectiveness by stage and channel.
     - Payer ratings.
     - Early risk alerts.
2. **Testimonials:** two cards with obvious placeholders, "[Customer quote to be added]" and
   "[Name, Company]".
3. **Results:** three stat tiles with placeholders, "[x]% faster payment", "[x] hours saved a week"
   and "[x] reminders sent", marked TODO.
4. **FAQ accordion:**
   - Which accounting systems does it work with? ERPNext today. Tally, Busy, Zoho Books, Odoo
     and custom ERPs are coming soon; tell us yours when you book a demo.
   - We use our own in-house ERP. Can you connect? That's planned, through an API or a
     scheduled export of customers, invoices and payments.
   - Do I have to approve every message? No: choose Manual, Semi-auto or Autopilot.
   - Which WhatsApp provider? The official WhatsApp Business API.
   - What if a customer already paid? The balance is re-checked right before sending, and
     reminders stop when payment is recorded.
   - Is AI required? No. It's optional and never changes amounts.
   - Can I test safely? Yes, with dry-run mode.
5. **Final call-to-action band:** blue, with white text, "Spend less time chasing and more time
   growing." and a "Book a demo" button.

**Check:** the whole home page, top to bottom, on desktop and mobile.

## Step 7: integrations page (`/integrations`)

- H1: "Works with the system you already use".
- Intro: "Due Nudge reads customers, invoices and payments from your accounting system, sends
  reminders, and stops when payment is recorded there. You don't re-enter anything."
- **Integration cards.** Each shows the product name as text, one line of description and a StatusBadge:
  - ERPNext: Available. "Installs as an app; reads invoices, credit notes and payments in real time."
  - Tally: Coming soon.
  - Busy: Coming soon.
  - Zoho Books: Coming soon.
  - Odoo: Coming soon.
  - Custom / in-house ERP: Coming soon. "Connect through an API or a scheduled export."
- **"How the connection works,"** in three steps:
  1. Connect (app, API or export).
  2. Due Nudge reads customers, invoices and payments.
  3. Payments recorded in your system stop reminders automatically.
- **"Don't see your system?"** band, with a "Tell us what you use" button to `/demo`.
- Each "Coming soon" card has a small "Notify me" link to `/demo?system=<name>`.

## Step 8: features and security pages

1. **`/features`**
   - One section per group: Automated reminders, WhatsApp & email, Payment links, Replies &
     promises, Approvals & control, Reports, Integrations.
   - Each section has a heading, a one-line promise, 4–6 icon bullets and a small mock-up.
   - Alternate the image side and the white or grey background.
   - End with a "Coming soon" card: "Reminders in your customers' language — Hindi, Tamil,
     Kannada, Telugu, Arabic, French, Spanish, German, Portuguese."
   - Make the nav "Features" item a dropdown linking to each section's anchor.
2. **`/security`,** with cards:
   - Your accounting system stays the source of truth: amounts, invoices and payments are read
     from it, never typed in or made up.
   - We read only what collections need: customers, contacts, invoices, credit notes and payments.
   - Role-based access: collections managers approve, executives prepare.
   - Every message logged with who approved it.
   - Customer opt-in and do-not-contact respected.
   - Dry run and stop all sending.

## Step 9: pricing and demo form

1. **`/pricing`**
   - Three plan cards, Starter, Growth and Enterprise, with "[Price]" placeholders. Each has a
     "Talk to us" button to `/demo`. Highlight Growth.
   - A monthly/annual toggle (visual only) and a comparison table below.
   - An FAQ:
     - Setup help is included.
     - WhatsApp message charges are billed by the provider.
     - Your accounting data stays the source of truth.
2. **`/demo`**
   - **Fields:**
     - Name
     - Work email
     - Company
     - Phone, with country code
     - Country
     - Accounting system / ERP: ERPNext, Tally, Busy, Zoho Books, Odoo, Custom / in-house or
       Other. "Other" shows a text field.
     - Invoices per month, as ranges
     - Message
   - **Behaviour:**
     - Pre-select the system from `?system=` in the URL.
     - Inline validation and a success state.
     - A consent checkbox: "I agree to be contacted about Due Nudge".
     - Submit as described under Tech, using `VITE_DEMO_FORM_ENDPOINT`.

## Step 10: finishing touches

- About, Contact, Privacy and Terms pages with simple, clearly marked TODO placeholder text.
- Each page gets a unique `<title>`, a meta description, Open Graph tags and exactly one H1.
- A favicon from the bell-with-check icon.
- Lazy-load heavy mock-ups.
- Check every route at 375px, tablet and desktop widths:
  - no horizontal scroll;
  - tap targets at least 44px.
- Fix broken internal links.
- **Accessibility pass:** alt text, labels, focus order and colour contrast.
- Keep every placeholder visibly bracketed.
- Add a README with:
  - setup (`npm install`, `npm run dev`, `npm run build`);
  - the `VITE_DEMO_FORM_ENDPOINT` variable;
  - a list of all remaining TODOs and placeholders.
