import { useEffect } from "react";
import type { ReactNode } from "react";
import { privacySections, termsSections } from "../content/legalDocuments";
import { Section } from "../components/ui";

type LegalDocument = "privacy" | "terms";

const documents = {
  privacy: {
    title: "Privacy Policy",
    updated: "16 December 2026",
    intro:
      "This policy explains how Due Nudge handles personal data across our website, enquiries and service.",
    sections: privacySections,
  },
  terms: {
    title: "Terms of Use",
    updated: "16 December 2026",
    intro:
      "These terms apply to your use of the Due Nudge website. The paid service is governed by a separate agreement.",
    sections: termsSections,
  },
} satisfies Record<
  LegalDocument,
  {
    title: string;
    updated: string;
    intro: string;
    sections: { id: string; title: string; content: ReactNode }[];
  }
>;

function Contents({ document }: { document: (typeof documents)[LegalDocument] }) {
  return (
    <nav aria-label={`${document.title} contents`}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-secondary">
        On this page
      </p>
      <ol className="space-y-1.5">
        {document.sections.map(({ id, title }, index) => (
          <li key={id}>
            <a
              className="block rounded px-2 py-1 text-sm leading-snug text-secondary hover:bg-blue-50 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              href={`#${id}`}
            >
              {index + 1}. {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function LegalPage({ kind }: { kind: LegalDocument }) {
  const legalDocument = documents[kind];

  useEffect(() => {
    if (!window.location.hash) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    const frame = window.requestAnimationFrame(() => {
      window.document.getElementById(id)?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [kind]);

  return (
    <>
      <Section className="pb-8 sm:pb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">
          Legal
        </p>
        <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          {legalDocument.title}
        </h1>
        <p className="mt-4 max-w-2xl text-secondary">{legalDocument.intro}</p>
        <p className="mt-4 text-sm text-secondary">
          <span className="font-semibold text-ink">Last updated:</span>{" "}
          {legalDocument.updated}
        </p>
      </Section>

      <Section className="pt-4 sm:pt-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[15rem_minmax(0,70ch)] lg:justify-center lg:gap-12">
          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded border border-line bg-white p-3">
              <Contents document={legalDocument} />
            </div>
          </aside>

          <div className="min-w-0">
            <details className="mb-8 rounded border border-line bg-white p-4 lg:hidden">
              <summary className="min-h-8 cursor-pointer font-semibold text-ink">
                Table of contents
              </summary>
              <div className="mt-3">
                <Contents document={legalDocument} />
              </div>
            </details>

            <article className="max-w-[70ch]">
              {legalDocument.sections.map(({ id, title, content }, index) => (
                <section
                  aria-labelledby={`${id}-heading`}
                  className="mb-10 scroll-mt-24 last:mb-0"
                  id={id}
                  key={id}
                >
                  <h2
                    className="mb-4 text-xl font-semibold leading-tight text-ink sm:text-2xl"
                    id={`${id}-heading`}
                  >
                    {index + 1}. {title}
                  </h2>
                  <div className="space-y-4 text-[0.9375rem] leading-7 text-secondary [&_a]:font-medium [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-brand-hover [&_strong]:font-semibold [&_strong]:text-ink">
                    {content}
                  </div>
                </section>
              ))}
            </article>
          </div>
        </div>
      </Section>
    </>
  );
}

export function PrivacyPage() {
  return <LegalPage kind="privacy" />;
}

export function TermsPage() {
  return <LegalPage kind="terms" />;
}
