# Due Nudge: Security page content (/security)

Copy for the website's Security page, written for every type of buyer:
- finance leaders (CFO, finance controller)
- IT and security teams
- legal, privacy and compliance
- the collections team who use it every day

Everything below describes how Due Nudge works today, or is clearly labelled as a plan or as
depending on the deployment model. Before publishing, go through the **"Before you publish"**
checklist at the end. It is for you, not for the site.

Layout notes for the developer are in *italics*.

---

## Hero

*Two columns. Left: text. Right: a simple diagram of
ERP → Due Nudge (approval, checks, audit) → WhatsApp / email → customer, with small shield icons.*

**Eyebrow:** Security & trust

**H1:** Collections automation you can trust with your customers — and your cash flow.

**Subtitle:** Due Nudge sends messages and payment links in your company's name. So we built it
the way a finance team would: your ERP stays the source of truth, every message can be reviewed
and traced, and nothing goes out that your rules don't allow.

**Buttons:**
- Request our security pack (primary, to /demo?topic=security)
- Talk to our team (secondary, to /contact)

---

## Five principles (icon row)

*Five compact cards in a row; they wrap on mobile.*

1. **Your ERP is the source of truth.** Amounts, invoices, due dates and payments are always read
   from your system. Never typed in, never guessed.
2. **Nothing leaves without your rules.** Manual approval is the default. Automation is something
   you switch on, stage by stage.
3. **Every action is recorded.** Who drafted, edited, approved and sent each message, and what the
   provider replied.
4. **Least data, least access.** We use only what collections needs, and staff see only what their
   role allows.
5. **Your customers stay in control.** Opt-in, opt-out, do-not-contact, quiet hours and daily
   limits are built in, not added later.

---

## Who this page is for

*Four tabs or four cards. Each links to an anchor further down.*

| For | What you care about | Where to look |
| --- | --- | --- |
| **CFO / Finance controller** | No wrong amounts, no chasing paid invoices, no reputational damage | Accuracy safeguards · Control over every message · Payments |
| **IT & security** | Access, identity, secrets, infrastructure, integration scope | Access & identity · Integrations · Infrastructure |
| **Legal, privacy & compliance** | Personal data, consent, retention, contracts, subprocessors | Privacy & compliance · Customer consent · AI governance |
| **Collections team** | Confidence that a click won't embarrass the company | Dry run · Approval queue · Stop all sending |

---

## 1. Your data: what we use, and where it lives

**Heading:** We use only what collections needs.

Due Nudge reads:
- customers and their billing contacts;
- open invoices, instalments, credit notes and advances;
- payments.

It does **not** need payroll, inventory, purchasing, general-ledger postings, bank credentials
or card data.

**Where your data lives depends on how you run Due Nudge:**

*Two side-by-side cards.*

- **Inside your ERP (ERPNext today).** Due Nudge installs as an app on your own ERP server.
  - Invoice and customer data never leave your database.
  - Reminders, approvals and logs are stored there too, under your backups and your access policies.
- **Connected service (for Microsoft Dynamics 365, NetSuite, Sage, SAP Business One and other ERPs).**
  - Due Nudge connects through the ERP's official API, with an access account you create and can revoke at any time.
  - It keeps only the fields listed above, for as long as collections needs them.
  - Data residency options are available on the Enterprise plan.

**What we never do:**
- sell or share your data;
- use your customers' data to train AI models;
- move money. Payments go straight to your own payment gateway account.

---

## 2. Accuracy safeguards: never the wrong number, never the wrong customer

**Heading:** The numbers in every reminder come from your books. Full stop.

- **Amounts come from code, not people or AI.** Invoice numbers, amounts, due dates and pay
  links are filled in from ERP data by the system. Staff and AI can't change them.
- **Credits counted first.** Credit notes and payments on account are subtracted before the
  customer is asked to pay, so the figure matches your receivables report.
- **Balance re-checked at the last second.** Just before each message is sent, Due Nudge reads
  the invoice's outstanding amount again. If it was paid in the meantime, the message is stopped
  automatically.
- **Reminders stop on payment.** Payments, journal entries and credit notes recorded in your
  system cancel pending reminders for those invoices.
- **One reminder per stage.** A customer can't receive the same reminder twice for the same
  invoice and stage, even if two scans overlap.
- **Promises and disputes respected.** When a customer promises a date, or disputes an invoice,
  chasing pauses and a person takes over.

---

## 3. Control over every message

**Heading:** Automation on your terms. Off by default.

- **Manual approval is the default.** Every reminder waits in an approval queue until someone
  with the right role approves it.
- **Three modes, chosen deliberately.** Choose Manual, Semi-auto or Autopilot globally, per
  customer group or per customer. Autopilot only ever runs where you have switched it on.
- **Guardrails that always escalate.** Large amounts, sensitive customers, disputed invoices and
  low-confidence wording always come back to a person, whatever mode is set.
- **Separation of duties.** Executives prepare and managers approve. You can also require that
  the person who edited a message is not the one who approves it.
- **Dry run.** Rehearse a full collections cycle: every message is prepared and logged, and none
  is sent. New installations start in dry run.
- **Stop all sending.** One button halts every outgoing message immediately: email, WhatsApp and
  scheduled jobs.
- **Edits are locked after approval.** An approved message can't be changed silently. To change
  it, it goes back to the queue.

---

## 4. Access & identity

**Heading:** The right people, with the right access, and nothing more.

- **Role-based access.**
  - Collections Manager: configure, approve, view reports.
  - Collections Executive: prepare, review and propose.
  - Your ERP's own roles and permissions still apply on top.
- **Sign in with your ERP identity.** The Due Nudge web app signs users in through your ERP's own
  login (OAuth 2.0 with PKCE). Your password policy, two-factor settings and account lockouts
  apply unchanged.
- **Short-lived sessions.** Access tokens last one hour, are kept only in the open browser tab,
  and are revoked on sign-out. No long-lived API keys are created for users.
- **Brute-force protection.** Sign-in and password-reset requests are rate-limited.
- **Restricted origins.** Your ERP accepts browser requests only from the Due Nudge app addresses
  you allow.
- **Enterprise single sign-on.** SAML / OIDC single sign-on with Microsoft Entra ID, Okta or
  Google Workspace, plus automated user provisioning. *(Enterprise plan; see "Before you publish".)*

---

## 5. Integrations & secrets

**Heading:** Connected safely, revocable any time.

- **Official APIs only.** Due Nudge connects to your ERP, WhatsApp provider and payment gateway
  through their documented APIs. No screen scraping, no shared logins.
- **Least-privilege connection accounts.** We'll help you create a dedicated integration user
  with read access to the records collections needs. You can revoke it at any time.
- **Secrets never reach the browser.** API tokens and keys are stored encrypted on the server
  (for ERPNext: password fields and site configuration). They never appear in the web app, in
  logs or in source code.
- **Verified webhooks.** Delivery receipts and replies from WhatsApp, and payment confirmations
  from gateways, are accepted only with a verification token or signature.
- **Provider wallet and limit protection.** If the WhatsApp provider reports a low balance or a
  block, sending pauses automatically and an alert is raised.

---

## 6. Customer consent & communication safety

**Heading:** Firm with invoices. Respectful with people.

- **WhatsApp opt-in.** Messages go only to customers who have opted in (on by default). Opt-in
  source and date are recorded.
- **Instant opt-out.** A customer replying STOP, UNSUBSCRIBE or a keyword you choose is opted out
  immediately and receives no further WhatsApp reminders. START opts them back in.
- **Do-not-contact.** Mark a customer or a channel as do-not-contact and Due Nudge will never
  message it.
- **Quiet hours, holidays and daily caps.** No reminders at night, on your holidays, or more
  than your set number per customer per day.
- **Approved templates only.** WhatsApp reminders use Meta-approved templates. Free-text replies
  are allowed only inside WhatsApp's 24-hour customer-service window, and only if you allow them.
- **Statements on request.** A statement of account attached as a PDF is generated from your
  ledger at send time.

---

## 7. Payments

**Heading:** We send the link. You receive the money.

- **Your gateway, your account.** Pay-now links are created in your own Razorpay, Paytm, Mswipe
  or other gateway account. Funds settle directly to you; Due Nudge never holds money.
- **No card or bank data.** Card and bank details are entered only on the gateway's secure page.
  Due Nudge never sees or stores them.
- **One link per invoice, with an expiry.** Links match the invoice's exact outstanding amount,
  expire on a schedule you set, and are cancelled automatically when the invoice is paid.
- **Confirmed by the gateway.** A payment counts only when the gateway confirms it, and it is
  recorded in your ERP for reconciliation.

---

## 8. AI governance

**Heading:** AI helps with words. Never with numbers.

- **Off by default.** AI wording and reply reading are optional and switched on only by an
  administrator.
- **AI can't change facts.** AI may rephrase a reminder politely. Every amount, invoice number,
  date and link in its output is checked against ERP data. If anything doesn't match, the AI
  text is discarded and your approved template is used instead.
- **Low confidence goes to a person.** Replies the AI isn't sure about, such as disputes, are
  routed to your team rather than answered automatically.
- **Minimal data sent.** Only what's needed to write the message is sent. Personal details are
  removed from what is stored in the AI call log.
- **Your choice of provider.** Use the AI provider and model your company has approved (for
  example Anthropic Claude, Google Gemini or DeepSeek), under your own API agreement.
- **No training on your data.** We don't use your data to train models, and we only use AI
  providers whose business terms say they don't train on API data.
- **Every AI call is logged:** when, for which message, the result and whether it passed the checks.

---

## 9. Audit trail & monitoring

**Heading:** Every reminder has a complete history.

For each message you can see:
- the rule and stage that created it;
- the original draft and every edit, with who made it and when;
- who approved, rejected or cancelled it, and why;
- the exact content sent, the recipient and the channel;
- the provider's response, and delivery and read receipts;
- the customer's replies, and any promise or dispute recorded.

**Also:**
- **Scan history.** Every daily scan is logged with what it found, created and skipped, and why.
- **Risk alerts.** Early warnings when a customer's payment behaviour changes, shown in the app
  and in a daily digest.
- **Exportable.** Message logs and reports can be exported for audit and internal review.

---

## 10. Infrastructure & encryption

**Heading:** Secure by design, wherever it runs.

- **Encrypted in transit.** All traffic between your browser, your ERP, Due Nudge and our
  providers uses HTTPS / TLS 1.2 or higher.
- **Encrypted at rest.** Stored credentials are encrypted. Hosted data is stored on encrypted
  disks with encrypted backups.
- **Hardened web app.** Strict security headers, no third-party scripts in the app, and
  dependencies monitored for known vulnerabilities.
- **Separated environments.** Development and testing use dummy data, never customer data.
- **Backups.**
  - Inside-your-ERP deployments are covered by your own backup policy.
  - The connected service is backed up daily, with tested restores.

---

## 11. Privacy & compliance

**Heading:** Privacy responsibilities by deployment.

Do not claim that using ERPNext, or Due Nudge, automatically makes an organization GDPR- or
DPDP-compliant. Explain the shared responsibilities and the actual deployment boundary:

- **ERPNext deployment.** Collection records remain in the customer's ERPNext environment.
  Hosting location, access, backups and customer-configured retention controls depend on that
  ERPNext deployment.
- **Clear roles.** The customer determines the purposes and lawful basis for customer-data
  processing and acts as controller / Data Fiduciary. Due Nudge processes service data on the
  customer's instructions under the agreement and DPA. MicroNXT separately determines how it
  handles website enquiries and its own customer records.
- **Purpose limitation.** Use only customer, invoice, balance and communication data needed for
  collections. Optional AI features remain off until an administrator enables them.
- **Rights requests.** For data in the customer's ERPNext environment, the customer's authorized
  team handles access, correction and deletion requests under its policies and applicable
  obligations. The customer can contact MicroNXT for data processed on its behalf.
- **Retention.** ERPNext deployments use the customer's ERP environment and its configured
  records and backup policies. Dedicated automated retention and rights-request tools for a
  separate hosted service are not available yet.
- **Other providers.** Messaging, payment gateways and any enabled AI provider may process
  limited data under their own service terms. Provide the current provider list and document
  relevant contracts and transfer safeguards; do not promise advance change notices unless that
  commitment is operational.

Add a clear note that customers should review their configuration and legal obligations with
their privacy or legal adviser. These website statements are not a certification or legal advice.

---

## 12. Protecting your customers from impersonation

**Heading:** Helping your customers recognise real reminders.

Payment reminders attract scammers. Due Nudge helps your customers trust the real ones:
- emails sent from **your own domain**, with SPF, DKIM and DMARC guidance during setup;
- WhatsApp messages from **your verified business account**, using approved templates only;
- pay links only on **your gateway's secure page**, never "transfer to this bank account" text;
- a **"How to verify our messages"** page template you can publish for your customers.

---

## 13. Certifications & assurance

**Heading:** Independent assurance, step by step.

*Simple timeline: done, in progress, planned. Keep it honest, and update it as things change.*

- **Today:**
  - role-based access, full audit trail;
  - encryption in transit;
  - secrets kept server-side;
  - GDPR / DPDP-aligned processes and DPA.
- **Next:** independent penetration test (a summary report is shared under NDA).
- **Planned:** SOC 2 Type II and ISO/IEC 27001.

**Line under the timeline:** "Need something specific for your vendor assessment? We'll complete
your security questionnaire."

---

## 14. Responsible disclosure

**Heading:** Found a vulnerability? Tell us.

We welcome reports from security researchers. Email **security@[your-domain]** with details. We
acknowledge within two business days, keep you updated, and won't take legal action against
good-faith research that follows this policy. Please don't access or change other people's data,
disrupt the service, or publicly disclose an issue before it's fixed.

*Also publish `/.well-known/security.txt` with the same contact.*

---

## 15. Security FAQ

*Accordion.*

- **Can Due Nudge send a message without anyone approving it?**
  Only if you've switched on Semi-auto or Autopilot for that stage or customer, and even then
  large amounts, disputes and sensitive customers come back to a person.
- **What if an invoice is paid after the reminder was approved?**
  The balance is re-checked just before sending. A paid invoice is never chased.
- **Can staff change the amount in a reminder?**
  No. Amounts and invoice numbers come from your ERP. Wording can be edited before approval;
  edits are recorded, and you can require a second person to approve them.
- **Does the AI see our customers' data?**
  Only if you turn AI on, and then only what's needed to write the message. The AI can't change
  any number, and its output is checked before use.
- **Where is our data stored?**
  Inside your own ERP for ERPNext deployments. For other ERPs, in the hosting region you choose
  on the Enterprise plan.
- **How do we stop everything in an emergency?**
  One click on "Stop all sending" halts every outgoing message immediately.
- **Can we revoke Due Nudge's access to our ERP?**
  Yes, at any time, by disabling the integration user or API key you created for it.
- **Do you hold our customers' payments?**
  No. Payments go straight to your own gateway account.
- **Can you sign our DPA or fill in our security questionnaire?**
  Yes. Request the security pack and we'll take it from there.

---

## Closing call to action

*Blue band.*

**Heading:** Bring your security team. We'll bring the answers.

**Text:** Get our security pack (architecture overview, data-flow diagram, subprocessor list, DPA
template and completed standard questionnaire) or book a session with our team.

**Buttons:** Request security pack · Book a demo

---
---

# Before you publish (not for the website)

Check each point. Remove or reword anything that isn't true yet.

**True today in the Due Nudge app (ERPNext):**
- [x] ERP as source of truth
- [x] credits subtracted
- [x] pre-send balance check
- [x] auto-stop on payment
- [x] one reminder per stage
- [x] Manual default, three modes and escalation
- [x] executive/manager roles; "block self-approval of edits" setting
- [x] dry run on new installs
- [x] stop all sending (kill switch)
- [x] edits locked after approval
- [x] web app sign-in with ERPNext OAuth 2.0 + PKCE: 1-hour token, tab-only storage, revoke on sign-out
- [x] rate-limited login and reset
- [x] CORS allowlist
- [x] secrets in password fields / site config
- [x] webhook verification token
- [x] WhatsApp wallet pause
- [x] opt-in default, STOP/START keywords, do-not-contact
- [x] quiet hours, holidays, daily cap
- [x] approved templates only; free text inside the 24-hour window if enabled
- [x] statement PDF
- [x] gateway payment links (Razorpay/Paytm/Mswipe) with expiry and auto-cancel; gateway-confirmed payments
- [x] AI off by default; number validator with template fallback; low-confidence escalation; AI call log with redaction; choice of Claude/Gemini/DeepSeek
- [x] full audit trail, scan history, risk alerts, exports

**Confirm or adjust before publishing:**
- [ ] **"Your ERP's two-factor settings apply"**: check that 2FA is enforced on the app's
  email-and-password sign-in, not only on the desk login. If not, reword to "your ERP's password
  policy applies", or fix it first.
- [ ] **Connected service for Dynamics / NetSuite / Sage / SAP B1** (data residency, daily
  backups, tested restores, encrypted disks, hosting regions): these connectors and the hosted
  service are not built yet. Either keep this content behind "available for these ERPs as they
  launch", or publish it only when the hosted service exists.
- [ ] **Enterprise SSO (SAML/OIDC, SCIM)**: not built. Keep "(Enterprise plan)" only once it is
  on the roadmap with a date; otherwise remove the bullet.
- [ ] **Retention controls and data-subject export/delete**: ERPNext installations use the
  customer's ERP environment and configured policies; automated controls for a separate hosted
  service are planned (Phase 6, item 8), not built. Do not imply automated management is live.
- [ ] **"No third-party scripts in the app", "strict security headers", "dependencies monitored"**:
  confirm the Amplify app's headers and turn on Dependabot before claiming.
- [ ] **"Provider confirms it doesn't train on API data"**: check the current terms of each AI
  provider you list.
- [ ] **"Notify before adding subprocessors"**, **"acknowledge within two business days"** and
  the **DPA**: these are commitments. Make sure someone owns them, and have a lawyer review the DPA.
- [ ] **Penetration test**: change "Next" to "Completed [month year]" only after it's done.
- [ ] **SOC 2 / ISO 27001**: keep as "Planned" until an audit actually starts; never show badges
  before you hold the report or certificate.
- [ ] Set up **security@[your-domain]** and `/.well-known/security.txt`.
- [ ] Prepare the **security pack** the call to action promises: architecture overview, data-flow
  diagram, subprocessor list, DPA template and a completed standard questionnaire (for example CAIQ Lite).
