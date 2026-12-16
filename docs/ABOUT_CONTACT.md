# Due Nudge: About and Contact page content

Website copy for `/about` and `/contact`. Facts not yet confirmed are shown in
**[brackets]**. Fill them in or remove the line before publishing; do not invent
company details. Layout notes are in *italics*.

---

# /about

## Hero

*Two columns. Left: text. Right: an invoice card with a bell and a green "Paid"
tick. No stock photos.*

**Eyebrow:** About Due Nudge

**H1:** We help good businesses get paid for the work they've already done.

**Subtitle:** Late payments quietly drain cash, time and relationships. Due Nudge
takes the chasing off your team's plate — politely, accurately and on your terms —
so you can spend your energy on growth, not follow-ups.

## The problem we started with

*Text on the left, three small stat-style cards on the right. Use generic
statements, not invented percentages.*

**Heading:** Collections is the job nobody has time for.

In most finance teams, chasing payments means spreadsheets, copy-pasted messages
and awkward phone calls. It's done when someone finds the time, which is usually
too late.

Reminders go out late or not at all. The same customer gets chased for an invoice
they paid last week. Important accounts get the same generic email as everyone
else. Meanwhile, cash that is already earned sits in receivables.

We built Due Nudge to fix that. It doesn't replace your finance team: it gives
them a reliable assistant that never forgets, never gets the number wrong and
never sends anything you haven't allowed.

*Cards:*
- **Cash tied up in receivables:** money you've already earned, waiting to come in.
- **Hours lost to manual chasing:** every week, across finance and sales.
- **Relationships at risk:** from late, inaccurate or tone-deaf reminders.

## What we believe

*Four cards in a 2×2 grid, each with an icon.*

1. **Accuracy is non-negotiable.** Every amount, invoice number and date comes
   from your books. A reminder with the wrong number does more harm than no
   reminder at all.
2. **People stay in control.** Automation should earn trust step by step. That's
   why manual approval is the default, and autopilot is something you choose.
3. **Firm with invoices, kind to people.** Your customers are relationships, not
   tickets. Polite wording, quiet hours, opt-outs and daily limits are built in.
4. **Work where your customers are.** Email alone isn't enough. Due Nudge meets
   customers on WhatsApp, with statements and pay links attached.

## How Due Nudge is different

*Three columns, each with an icon.*

- **ERP-first, not spreadsheet-first.** Due Nudge reads directly from your ERP or
  accounting system, so there's nothing to upload and nothing to reconcile twice.
- **Safety built into every step.** Balance re-checks before sending, automatic
  stop on payment, dry-run rehearsals, a one-click stop and a complete audit trail.
- **Built for growing and global businesses.** Multi-company, multi-currency and
  multi-channel, designed for distributors, manufacturers and traders from India
  to the Gulf and Europe.

## Our story

*Short timeline, or a single paragraph. Replace every bracketed item with real
facts, or delete the line.*

**Heading:** Built by people who've lived the problem.

Due Nudge is built by **[Company legal name]**, a team with **[x] years** of
experience implementing ERP systems and finance processes for distributors,
manufacturers and retailers. We saw the same pattern across **[sectors/regions]**:
excellent ERPs, and collections still run on spreadsheets and memory.

*Timeline (optional):*
- **[Year]:** started with collections automation for ERPNext customers.
- **[Year]:** WhatsApp reminders, payment links and AI-assisted replies.
- **[Year]:** connectors for leading ERPs such as Microsoft Dynamics 365, NetSuite
  and Sage *(only once launched)*.

## Who we work with

*Icon list.*

- **Distributors and wholesalers** with hundreds of trade customers on credit.
- **Manufacturers** with dealer and channel networks.
- **Traders and retailers** managing B2B accounts across branches.
- **Finance teams** that want control and visibility, not another tool to babysit.

*Optional line, only with permission:* "Trusted by [customer names with
permission]."

## Leadership

*Hide this section unless real names, photos and permission are ready
(`SHOW_TEAM = false` by default).*

*Card per person: photo, name, title, one line, LinkedIn link.*
- **[Name]**, **[Title]**: [one line on background].
- **[Name]**, **[Title]**: [one line on background].

## Trust & security

*One-line band linking to `/security`.*

**Text:** Your ERP stays the source of truth, every message is approved and
traced, and customers' choices are always respected.

**Link:** Read how we keep you safe →

## Closing call to action

*Blue band.*

**Heading:** Let's get your receivables moving.

**Buttons:** Book a demo · Contact us

---

# /contact

## Hero

**Eyebrow:** Contact

**H1:** Talk to the Due Nudge team.

**Subtitle:** Questions about features, integrations, pricing or security? Tell us
a little about your business and we'll get back to you within **[one business
day]**.

## Contact options

*Four cards in a row; they wrap on mobile. Each card has an icon, a title, one
line and an action.*

1. **Book a demo:** see Due Nudge with your own collections scenario. → Button
   *Book a demo* (`/demo`).
2. **Sales:** pricing, plans and enterprise requirements. →
   `sales@[your-domain]`
3. **Support:** existing customers: help with setup, templates or sending. →
   `support@[your-domain]` · *[Support hours, e.g. Mon–Fri, 9:30–18:30 IST]*
4. **Security & privacy:** security questionnaires, DPA requests, vulnerability
   reports. → `security@[your-domain]`

*Optional, only if you want to show it:* **WhatsApp:** chat with us on WhatsApp →
`[WhatsApp business number]` (a `https://wa.me/<number>` link).

## Contact form

*Two columns: form on the left, "What happens next" on the right.*

**Form heading:** Send us a message

**Fields:**
- Full name (required)
- Work email (required, validated)
- Company (required)
- Phone, with country code (optional)
- Country (select)
- Topic (select): Sales & pricing · Product question · Integrations · Partnership
  · Support (existing customer) · Security & privacy · Other
- ERP / accounting system (select, optional): Microsoft Dynamics 365 · Oracle
  NetSuite · Sage · SAP Business One · Odoo · Zoho Books · Tally · Busy · ERPNext
  · Custom / in-house · Other
- Message (required, 20–2000 characters)
- Consent checkbox (required): "I agree to Due Nudge contacting me about my
  enquiry. See our [Privacy Policy](/privacy)."

**Button:** Send message

**Success state:** "Thanks, [first name]. We've received your message and will
reply within [one business day]. For urgent support, email
support@[your-domain]."

**Error state:** "Something went wrong sending your message. Please try again, or
email hello@[your-domain]."

*Submission method and spam protection: POST to `VITE_CONTACT_FORM_ENDPOINT`
(falls back to logging in the console), a honeypot field and an invisible CAPTCHA.
Pre-select the topic from `?topic=` (for example `/contact?topic=security`).*

**What happens next** *(right column, three numbered steps):*
1. We read your message and route it to the right person: sales, product, support
   or security.
2. We reply within **[one business day]**, usually sooner.
3. If it helps, we set up a short call or a tailored demo with your own ERP
   scenario.

## Office & company details

*Only show the fields that are filled in.*

- **[Company legal name]**
- **[Registered office address, line 1]**, **[City, State, PIN / Postcode]**,
  **[Country]**
- **Phone:** [number] · **Email:** hello@[your-domain]
- **[Company registration / CIN, GSTIN, VAT number]**, if you want to show them.

*Optional map: avoid third-party map embeds that set cookies. Use a static map
image or a "Get directions" link instead.*

## Partners

*Small band.*

**Heading:** ERP partners and resellers

**Text:** Implementing ERPs for clients? Partner with us to add collections
automation to your projects.

**Button:** Become a partner (to `/contact?topic=partnership`)

## Contact FAQ

*Accordion.*

- **How quickly will you reply?** Within [one business day] on working days.
- **Can I see a demo with my own ERP?** Yes. Pick your system in the demo form and
  we'll tailor it.
- **Do you work with companies outside India?** Yes. Due Nudge supports multiple
  currencies and companies, and works with customers in the Gulf, Europe and
  beyond.
- **I'm an existing customer with an urgent issue.** Email
  support@[your-domain] and include your company name and what you were doing.
- **How do I request a DPA or send a security questionnaire?** Email
  security@[your-domain], or pick "Security & privacy" in the form.

---

# To fill in before publishing (not for the website)

- [ ] Company legal name, registered address, phone, registration numbers
  (CIN/GSTIN/VAT)
- [ ] Mailboxes with owners: `hello@`, `sales@`, `support@`, `security@` on your
  domain
- [ ] Reply-time promise ("one business day") and support hours: only what you
  can keep
- [ ] Our story: real years, sectors and regions; remove the connector milestone
  until launched
- [ ] Leadership: real names, titles, photos and permission (keep `SHOW_TEAM =
  false` until then)
- [ ] Customer names only with written permission
- [ ] WhatsApp business number, if you want to show it
- [ ] Contact form endpoint (`VITE_CONTACT_FORM_ENDPOINT`), Cloudflare Turnstile
  site key (`VITE_TURNSTILE_SITE_KEY`), and server-side token verification
- [ ] Privacy Policy page live before the forms go live
