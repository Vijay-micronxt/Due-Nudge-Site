import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { siteUrl } from "./pageMetadata";

const siteDomain = siteUrl.replace(/^https?:\/\//, "");

type LegalSection = {
  id: string;
  title: string;
  content: ReactNode;
};

function BulletList({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-6">{children}</ul>;
}

export const privacySections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    content: (
      <>
        <p>
          This Privacy Policy explains how{" "}
          <strong>MicroNXT Solution Private Limited</strong>{" "}
          (&quot;<strong>Due Nudge</strong>&quot;, &quot;<strong>we</strong>&quot;,
          &quot;<strong>us</strong>&quot;) collects, uses and protects personal
          data when you:
        </p>
        <BulletList>
          <li>
            visit our website <strong>{siteDomain}</strong> (the &quot;Website&quot;);
          </li>
          <li>contact us or request a demo;</li>
          <li>
            use the Due Nudge web app or service as a customer or user (the
            &quot;Service&quot;).
          </li>
        </BulletList>
        <p>
          <strong>Registered office:</strong> No. 308, 3rd Floor, Regent Prime,
          Property No. 48, Whitefield Main Road, Whitefield, Bengaluru,
          Karnataka 560066, India.{" "}
          <strong>Company registration no.:</strong> U74999KA2016PTC092737.{" "}
          <strong>Contact:</strong> privacy@micronxt.com.
        </p>
        <p>
          <strong>Grievance Officer</strong> (India, DPDP Act): Mahaveer,
          mahaveer@micronxt.com, No. 308, 3rd Floor, Regent Prime, Property
          No. 48, Whitefield Main Road, Whitefield, Bengaluru, Karnataka
          560066, India.
        </p>
      </>
    ),
  },
  {
    id: "controller-or-processor",
    title: "Our role: controller or processor",
    content: (
      <BulletList>
        <li>
          <strong>Website, enquiries and our own customer relationship:</strong>{" "}
          we decide how your data is used. We are the <strong>data controller</strong>{" "}
          (a <strong>Data Fiduciary</strong> under India&apos;s DPDP Act).
        </li>
        <li>
          <strong>Data inside the Service:</strong> when our customers
          (businesses) use Due Nudge to send payment reminders to their
          customers, the business decides what data is used and why. The
          business is the controller / Data Fiduciary, and we act as its{" "}
          <strong>processor</strong> (<strong>Data Processor</strong>), following
          its instructions under our agreement and DPA. If you received a
          reminder sent with Due Nudge and have a question about your data,
          please contact the business that sent it. We will help them respond.
        </li>
      </BulletList>
    ),
  },
  {
    id: "data-we-collect",
    title: "Data we collect",
    content: (
      <>
        <p>
          <strong>a) When you visit the Website</strong>
        </p>
        <BulletList>
          <li>
            <strong>Technical data:</strong> IP address, browser and device type,
            pages viewed, referring page, date and time. We use this for security
            and to understand how the Website is used.
          </li>
          <li>
            <strong>Cookies:</strong> see section 8.
          </li>
        </BulletList>
        <p>
          <strong>b) When you contact us or request a demo</strong>
        </p>
        <p>
          Name, work email, company, job title (if given), phone number, country;
          your ERP or accounting system, company size, and the message you send
          us; your consent choices, and the date and time you gave them.
        </p>
        <p>
          <strong>c) When you use the Service (account users)</strong>
        </p>
        <p>
          Name, work email, role and the company you belong to; sign-in and
          security logs, including sign-in times, IP address and actions taken
          such as approvals and edits. These form the audit trail our customers
          rely on.
        </p>
        <p>
          <strong>d) Data we process for our customers (as processor)</strong>
        </p>
        <BulletList>
          <li>
            <strong>Their customers&apos; business contact details:</strong>{" "}
            contact names, email addresses, phone and WhatsApp numbers;
            communication preferences such as opt-in, opt-out and do-not-contact.
          </li>
          <li>
            <strong>Invoice and payment information</strong> read from the
            customer&apos;s ERP: invoice numbers, amounts, due dates, payment
            status.
          </li>
          <li>
            <strong>Messages sent and received</strong> through the Service, and
            delivery and read receipts.
          </li>
          <li>
            <strong>We do not collect</strong> card numbers, bank account
            credentials or payment passwords. Payments are made on the payment
            gateway&apos;s own secure page.
          </li>
        </BulletList>
        <p>
          We don&apos;t knowingly collect data about children, and the Service is
          not meant for individuals under 18.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-data",
    title: "How we use your data, and why",
    content: (
      <>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-ink">
                <th className="py-2 pr-4 font-semibold">Purpose</th>
                <th className="py-2 pr-4 font-semibold">Data used</th>
                <th className="py-2 font-semibold">Legal basis (GDPR) / ground (DPDP)</th>
              </tr>
            </thead>
            <tbody className="[&_tr]:border-b [&_tr]:border-line [&_td]:py-3 [&_td]:pr-4 [&_td]:align-top">
              <tr><td>Run, secure and improve the Website</td><td>Technical data</td><td>Legitimate interests / legitimate use</td></tr>
              <tr><td>Respond to enquiries and demo requests</td><td>Contact and enquiry data</td><td>Steps before a contract; consent where required</td></tr>
              <tr><td>Send product news and marketing (optional)</td><td>Name, email</td><td>Consent; you can opt out at any time</td></tr>
              <tr><td>Provide the Service to customers</td><td>Account and Service data</td><td>Contract</td></tr>
              <tr><td>Keep the Service secure and maintain audit logs</td><td>Logs, account data</td><td>Legitimate interests; legal obligation</td></tr>
              <tr><td>Process data for our customers</td><td>Section 3(d) data</td><td>On the customer&apos;s instructions (processor)</td></tr>
              <tr><td>Billing and accounting</td><td>Company and billing contact data</td><td>Contract; legal obligation</td></tr>
              <tr><td>Meet legal requirements and resolve disputes</td><td>As needed</td><td>Legal obligation; legitimate interests</td></tr>
            </tbody>
          </table>
        </div>
      </>
    ),
  },
  {
    id: "ai-features",
    title: "AI features",
    content: (
      <>
        <p>
          Some optional features of the Service use artificial intelligence:
          suggesting the wording of a reminder, and understanding customer
          replies. They are <strong>off by default</strong> and switched on by our
          customer&apos;s administrator.
        </p>
        <BulletList>
          <li>
            When they&apos;re on, only the information needed for the task is
            sent to the AI provider. Amounts, invoice numbers and dates are
            checked against ERP data and can&apos;t be changed by AI.
          </li>
          <li>AI call records are stored with personal details removed.</li>
          <li>
            We use AI providers under business terms that{" "}
            <strong>do not allow them to train their models on this data</strong>.
          </li>
          <li>
            AI output is used to support people. Important decisions, such as
            disputes, are routed to a human.
          </li>
        </BulletList>
      </>
    ),
  },
  {
    id: "sharing-data",
    title: "Who we share data with",
    content: (
      <>
        <p>We don&apos;t sell personal data. We share it only with:</p>
        <BulletList>
          <li>
            <strong>Trusted service providers</strong> who help us run the
            Website and Service, such as hosting, messaging and, only if a
            customer switches it on, AI services. They act on our instructions,
            under contracts that require them to protect your data and use it
            only for that purpose. A list is available on request from{" "}
            privacy@micronxt.com.
          </li>
          <li>
            <strong>Payment gateways</strong> chosen by our customer (for example
            Razorpay, Paytm, Mswipe), when a pay link is used. The gateway
            processes the payment under its own privacy policy.
          </li>
          <li>
            <strong>Professional advisers and authorities,</strong> where the
            law requires it, or to protect our rights, users or the public.
          </li>
          <li>
            <strong>A buyer or successor,</strong> if our business is reorganised
            or sold, under the same protections.
          </li>
        </BulletList>
      </>
    ),
  },
  {
    id: "international-transfers",
    title: "International transfers",
    content: (
      <p>
        We and our service providers may process data in India and in other
        countries. Where data leaves the EU/EEA or the
        UK, we use safeguards such as the European Commission&apos;s{" "}
        <strong>Standard Contractual Clauses</strong>. Transfers from India
        follow the DPDP Act and any restrictions notified by the Government of
        India.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    content: (
      <BulletList>
        <li>
          <strong>Strictly necessary:</strong> needed for the Website to work and
          stay secure, for example spam protection on forms. These can&apos;t be
          switched off.
        </li>
        <li>
          <strong>Analytics:</strong> we use privacy-friendly analytics that do
          not use cookies or track you across sites.
        </li>
        <li>
          We don&apos;t use advertising cookies.
        </li>
      </BulletList>
    ),
  },
  {
    id: "retention",
    title: "How long we keep data",
    content: (
      <BulletList>
        <li>
          Enquiries and demo requests: up to <strong>24 months</strong> after
          our last contact, unless you become a customer.
        </li>
        <li>
          Customer account and billing records: for the contract term, plus the
          period required by tax and company law (<strong>8 years</strong> in
          India for accounting records).
        </li>
        <li>
          Website and service security logs: <strong>180 days</strong>, as
          required by CERT-In directions.
        </li>
        <li>
          Data processed for customers: for ERPNext deployments, this data stays
          in the customer&apos;s own system under the customer&apos;s retention
          policy. For other deployments, retention is set out in the
          customer&apos;s contract, and data is deleted or returned when the
          contract ends.
        </li>
      </BulletList>
    ),
  },
  {
    id: "security",
    title: "How we protect data",
    content: (
      <>
        <p>
          We use technical and organisational measures appropriate to the risk,
          including:
        </p>
        <BulletList>
          <li>encryption in transit (HTTPS/TLS);</li>
          <li>encrypted storage of credentials;</li>
          <li>role-based access;</li>
          <li>audit logs;</li>
          <li>short-lived sign-in sessions;</li>
          <li>access to production limited to authorised staff;</li>
          <li>regular review of our security practices.</li>
        </BulletList>
        <p>
          More detail is on our <Link to="/security">Security page</Link>. No
          system is completely secure. If a breach affects your personal data,
          we will notify you and the relevant authorities as the law requires.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    content: (
      <>
        <p>Depending on where you live, you may have the right to:</p>
        <BulletList>
          <li><strong>access</strong> your personal data, and get a summary of how it is processed;</li>
          <li><strong>correct</strong> or <strong>complete</strong> inaccurate data;</li>
          <li><strong>erase</strong> your data;</li>
          <li><strong>withdraw consent</strong> at any time, without affecting earlier processing;</li>
          <li><strong>object to</strong>, or <strong>restrict</strong>, certain processing (GDPR);</li>
          <li><strong>data portability</strong> (GDPR);</li>
          <li><strong>nominate</strong> someone to exercise your rights if you die or become incapacitated (DPDP);</li>
          <li>
            <strong>raise a grievance</strong> with us, and then complain to the{" "}
            <strong>Data Protection Board of India</strong> or your local data
            protection authority.
          </li>
        </BulletList>
        <p>
          To use these rights, email <strong>privacy@micronxt.com</strong>.
          We&apos;ll reply within <strong>30 days</strong> and may need to
          verify your identity. If your request is about data we process for one
          of our customers (section 2), we&apos;ll pass it to that customer and
          support them in responding.
        </p>
        <p>
          <strong>Opting out of WhatsApp reminders:</strong> if you receive
          reminders sent with Due Nudge, reply <strong>STOP</strong> to stop
          WhatsApp reminders from that business, or contact the business
          directly.
        </p>
      </>
    ),
  },
  {
    id: "service-customers",
    title: "Customers of the Service",
    content: (
      <>
        <p>
          If your company uses Due Nudge, our processing of your customers&apos;
          data is governed by your <strong>Subscription Agreement</strong> and
          our <strong>Data Processing Agreement</strong>. These set out:
        </p>
        <BulletList>
          <li>our processor obligations;</li>
          <li>the service providers we use;</li>
          <li>security measures;</li>
          <li>breach notification;</li>
          <li>how data is returned and deleted at the end of the contract.</li>
        </BulletList>
        <p>
          You are responsible for having a lawful basis to contact your
          customers, and for respecting their consent choices. The Service gives
          you tools for this: opt-in, opt-out and do-not-contact.
        </p>
      </>
    ),
  },
  {
    id: "policy-changes",
    title: "Changes to this policy",
    content: (
      <p>
        We may update this policy. We&apos;ll change the &quot;Last
        updated&quot; date and, for significant changes, let customers know in
        advance by email or in the app.
      </p>
    ),
  },
  {
    id: "privacy-contact",
    title: "Contact",
    content: (
      <>
        <p>
          <strong>MicroNXT Solution Private Limited</strong>, No. 308, 3rd
          Floor, Regent Prime, Property No. 48, Whitefield Main Road,
          Whitefield, Bengaluru, Karnataka 560066, India.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>Privacy questions and requests:</strong> privacy@micronxt.com</li>
          <li><strong>Grievance Officer:</strong> Mahaveer, mahaveer@micronxt.com</li>
        </ul>
      </>
    ),
  },
];

export const termsSections: LegalSection[] = [
  {
    id: "about-these-terms",
    title: "About these terms",
    content: (
      <>
        <p>
          These Terms of Use (&quot;Terms&quot;) apply to your use of the
          website <strong>{siteDomain}</strong> (the &quot;Website&quot;),
          operated by <strong>MicroNXT Solution Private Limited</strong>
          (&quot;Due Nudge&quot;, &quot;we&quot;, &quot;us&quot;), registered
          office No. 308, 3rd Floor, Regent Prime, Property No. 48, Whitefield
          Main Road, Whitefield, Bengaluru, Karnataka 560066, India, company
          no. U74999KA2016PTC092737.
        </p>
        <p>
          By using the Website, you agree to these Terms. If you don&apos;t
          agree, please don&apos;t use the Website.
        </p>
        <p>
          <strong>Using the Due Nudge service is different.</strong> Access to
          and use of the Due Nudge application and services (the
          &quot;Service&quot;) is governed by a separate{" "}
          <strong>Subscription Agreement</strong>,
          signed or accepted when you subscribe. If that agreement conflicts
          with these Terms, that agreement prevails for the Service.
        </p>
      </>
    ),
  },
  {
    id: "using-the-website",
    title: "Using the Website",
    content: (
      <>
        <p>
          You may use the Website to learn about Due Nudge, contact us and
          request a demo. You agree not to:
        </p>
        <BulletList>
          <li>use the Website for anything unlawful, misleading or harmful;</li>
          <li>
            try to gain unauthorised access to the Website, our systems or other
            users&apos; data, or test their vulnerability, except under our{" "}
            <Link to="/security#responsible-disclosure">
              responsible disclosure policy
            </Link>
            ;
          </li>
          <li>
            disrupt the Website, for example with malware, denial-of-service
            attacks or excessive automated requests;
          </li>
          <li>
            scrape, copy or harvest content or data from the Website by
            automated means without our written permission;
          </li>
          <li>submit false information in our forms, or impersonate anyone.</li>
        </BulletList>
      </>
    ),
  },
  {
    id: "website-information",
    title: "Information on the Website",
    content: (
      <>
        <p>We work to keep the Website accurate and up to date, but:</p>
        <BulletList>
          <li>
            <strong>It is general information, not advice or an offer.</strong>{" "}
            Features, integrations, plans and prices can change and may vary by
            region, edition or contract. The terms of your agreement with us
            decide what is included.
          </li>
          <li>
            <strong>Product images and sample data are illustrations.</strong>{" "}
            Names, amounts and figures in product screenshots are examples, not
            real customers or results.
          </li>
          <li>
            <strong>
              Some features or integrations may be described as planned or in
              development.
            </strong>{" "}
            We don&apos;t guarantee when, or whether, they will be released.
          </li>
        </BulletList>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    content: (
      <>
        <p>
          The Website and everything on it are owned by us or our licensors and
          protected by intellectual property laws. This includes text, design,
          graphics, logos, the &quot;Due Nudge&quot; name, product screenshots
          and code. You may view and print pages for your own business
          evaluation. You may not copy, modify, republish or use them
          commercially without our written permission.
        </p>
        <p>
          <strong>Third-party names:</strong> names of ERP and accounting
          systems, messaging platforms and payment providers mentioned on the
          Website are trademarks of their owners. They are used only to describe
          compatibility, and don&apos;t imply endorsement or partnership unless
          we say so.
        </p>
      </>
    ),
  },
  {
    id: "your-submissions",
    title: "Your submissions",
    content: (
      <p>
        When you send us information through forms or email, you confirm it is
        accurate and that you may share it. We&apos;ll handle personal data as
        described in our <Link to="/privacy">Privacy Policy</Link>. If you send
        us feedback or ideas, we may use them without obligation to you.
      </p>
    ),
  },
  {
    id: "third-party-links",
    title: "Links to other websites",
    content: (
      <p>
        The Website may link to third-party websites, such as integration
        partners or payment providers. We don&apos;t control them and aren&apos;t
        responsible for their content or privacy practices.
      </p>
    ),
  },
  {
    id: "availability",
    title: "Availability",
    content: (
      <p>
        We may change, suspend or withdraw any part of the Website at any time.
        We don&apos;t guarantee it will always be available or free from errors
        or viruses. Please use your own security software.
      </p>
    ),
  },
  {
    id: "disclaimer",
    title: "Disclaimer",
    content: (
      <p>
        To the extent the law allows, the Website is provided{" "}
        <strong>&quot;as is&quot;</strong> and{" "}
        <strong>&quot;as available&quot;</strong>, without warranties of any
        kind, express or implied, including fitness for a particular purpose,
        accuracy or non-infringement.
      </p>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of liability",
    content: (
      <p>
        To the extent the law allows, we are not liable for any indirect or
        consequential loss, or any loss of profit, revenue, data or goodwill,
        arising from your use of the Website or reliance on its content. Our
        total liability for any claim relating to the Website is limited to{" "}
        <strong>INR 10,000</strong>. Nothing in
        these Terms limits liability that can&apos;t be limited by law, such as
        liability for fraud.
      </p>
    ),
  },
  {
    id: "indemnity",
    title: "Indemnity",
    content: (
      <p>
        If you breach these Terms, or misuse the Website, you agree to cover our
        reasonable losses and costs arising from it.
      </p>
    ),
  },
  {
    id: "terms-changes",
    title: "Changes to these Terms",
    content: (
      <p>
        We may update these Terms. The &quot;Last updated&quot; date shows when.
        Continuing to use the Website after a change means you accept the
        updated Terms.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law and disputes",
    content: (
      <p>
        These Terms are governed by the laws of <strong>India</strong>. The
        courts at <strong>Bengaluru, Karnataka</strong> have exclusive
        jurisdiction, subject to any mandatory rights you have under the laws
        of your country.
      </p>
    ),
  },
  {
    id: "terms-contact",
    title: "Contact",
    content: (
      <p>
        <strong>MicroNXT Solution Private Limited</strong>, No. 308, 3rd Floor,
        Regent Prime, Property No. 48, Whitefield Main Road, Whitefield,
        Bengaluru, Karnataka 560066, India · legal@micronxt.com
      </p>
    ),
  },
];
