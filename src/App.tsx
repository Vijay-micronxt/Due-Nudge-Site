import { lazy, Suspense, useEffect, useLayoutEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import SiteLayout from "./components/SiteLayout";
import { erpLandingPages } from "./content/erpLandingPages";
const HomePage = lazy(() => import("./pages/HomePage"));
const FeaturesPage = lazy(() => import("./pages/FeaturesPage"));
const IntegrationsPage = lazy(() => import("./pages/IntegrationsPage"));
const HowItWorksPage = lazy(() => import("./pages/HowItWorksPage"));
const WhatsAppPage = lazy(() => import("./pages/WhatsAppPage"));
const SecurityPage = lazy(() => import("./pages/SecurityPage"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const DemoPage = lazy(() => import("./pages/DemoPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const PrivacyPage = lazy(() =>
  import("./pages/LegalPage").then(({ PrivacyPage: Page }) => ({
    default: Page,
  })),
);
const TermsPage = lazy(() =>
  import("./pages/LegalPage").then(({ TermsPage: Page }) => ({
    default: Page,
  })),
);
const ErpLandingPage = lazy(() => import("./pages/ErpLandingPage"));

const pages = [
  { path: "/", title: "Accounts Receivable Automation", description: "Automate ERP-connected invoice reminders on WhatsApp and email with approvals, secure pay links and automatic payment updates." },
  { path: "/features", title: "Accounts Receivable Software Features", description: "Explore automated reminders, WhatsApp and email messaging, secure pay links, reply tracking, approvals and collections reporting." },
  { path: "/integrations", title: "ERP and Accounting Integrations", description: "Connect Due Nudge to Microsoft Dynamics 365, NetSuite, Sage, SAP Business One, Odoo, accounting systems or an in-house ERP." },
  { path: "/how-it-works", title: "How ERP Accounts Receivable Automation Works", description: "See how Due Nudge reads invoices, prepares approved reminders, collects payments and updates your ERP automatically." },
  { path: "/whatsapp", title: "WhatsApp Invoice Reminders", description: "Send approved invoice reminders and secure payment links on WhatsApp, with customer controls and delivery receipts." },
  { path: "/security", title: "ERP Payment Reminder Security", description: "Review Due Nudge controls for ERP accuracy, approvals, payment verification, data protection and audit trails." },
  { path: "/pricing", title: "Due Nudge Pricing", description: "Compare Growth, Business and Enterprise options and discuss the right Due Nudge plan for your collections workflow." },
  { path: "/demo", title: "Book an Accounts Receivable Demo", description: "Book a tailored Due Nudge demo for your ERP, invoice volume and accounts receivable workflow." },
  { path: "/about", title: "About Due Nudge and MicroNXT", description: "Learn how MicroNXT built Due Nudge to improve accounts receivable collections with accurate, controlled reminders." },
  { path: "/contact", title: "Contact Due Nudge", description: "Contact the Due Nudge team about integrations, pricing, security or a product demonstration." },
  { path: "/privacy", title: "Privacy Policy", description: "Read how MicroNXT Solution Private Limited collects, uses and protects personal data in Due Nudge and on this website." },
  { path: "/terms", title: "Website Terms of Use", description: "Review the terms that apply to use of the Due Nudge website." },
];

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="mx-auto flex min-h-[32rem] max-w-content items-start px-5 py-20 sm:px-8 sm:py-28">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-secondary">
          Details for this page will be published before launch.
        </p>
      </div>
    </div>
  );
}

function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const erpPage = erpLandingPages.find(
      ({ slug }) => pathname === `/integrations/${slug}`,
    );
    const page = pages.find((candidate) => candidate.path === pathname) ??
      (erpPage
        ? {
            path: `/integrations/${erpPage.slug}`,
            title: erpPage.title,
            description: erpPage.description,
          }
        : undefined);
    document.title = page ? `${page.title} | Due Nudge` : "Due Nudge | Accounts receivable automation";
    const description = page?.description ?? "Due Nudge accounts receivable reminders.";

    function setMeta(attribute: "name" | "property", key: string, content: string) {
      let tag = document.head.querySelector<HTMLMetaElement>(
        `meta[${attribute}="${key}"]`,
      );
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, key);
        document.head.append(tag);
      }
      tag.content = content;
    }

    setMeta("name", "description", description);
    setMeta("property", "og:title", document.title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", `https://micronxt.com${pathname}`);
    setMeta("property", "og:locale", "en_IN");
    setMeta("property", "og:site_name", "Due Nudge");

    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", document.title);
    setMeta("name", "twitter:description", description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = `https://micronxt.com${pathname}`;

    const schemaId = "route-breadcrumb-schema";
    document.getElementById(schemaId)?.remove();
    if (pathname !== "/") {
      const breadcrumbSchema = document.createElement("script");
      breadcrumbSchema.id = schemaId;
      breadcrumbSchema.type = "application/ld+json";
      const position = [
        { name: "Home", item: "https://micronxt.com/" },
        {
          name: page?.title ?? "Page",
          item: `https://micronxt.com${pathname}`,
        },
      ];
      breadcrumbSchema.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: position.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.item,
        })),
      });
      document.head.append(breadcrumbSchema);
    }
  }, [pathname]);

  return null;
}

function ScrollToTopOnNavigation() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    function handleInternalNavigation(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;

      const destination = new URL(link.href);
      if (destination.origin !== window.location.origin) return;

      const changingPath = destination.pathname !== window.location.pathname;
      const clearingHash = Boolean(window.location.hash && !destination.hash);
      if (changingPath || clearingHash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    }

    document.addEventListener("click", handleInternalNavigation, true);
    return () =>
      document.removeEventListener("click", handleInternalNavigation, true);
  }, []);

  useLayoutEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [hash, pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <RouteMetadata />
      <ScrollToTopOnNavigation />
      <Suspense
        fallback={
          <div
            aria-label="Loading page"
            className="min-h-screen px-5 py-20 text-center text-secondary"
            role="status"
          >
            Loading…
          </div>
        }
      >
        <Routes>
          <Route element={<SiteLayout />}>
            <Route element={<HomePage />} path="/" />
            <Route element={<FeaturesPage />} path="/features" />
            <Route element={<IntegrationsPage />} path="/integrations" />
            <Route element={<HowItWorksPage />} path="/how-it-works" />
            <Route element={<WhatsAppPage />} path="/whatsapp" />
            <Route element={<SecurityPage />} path="/security" />
            <Route element={<PricingPage />} path="/pricing" />
            <Route element={<DemoPage />} path="/demo" />
            <Route element={<AboutPage />} path="/about" />
            <Route element={<ContactPage />} path="/contact" />
            <Route element={<PrivacyPage />} path="/privacy" />
            <Route element={<TermsPage />} path="/terms" />
            <Route
              element={<ErpLandingPage />}
              path="/integrations/:systemSlug"
            />
            {pages
              .filter(
                ({ path }) =>
                  ![
                    "/",
                    "/features",
                    "/integrations",
                    "/how-it-works",
                    "/whatsapp",
                    "/security",
                    "/pricing",
                    "/demo",
                    "/about",
                    "/contact",
                    "/privacy",
                    "/terms",
                  ].includes(path),
              )
              .map(({ path, title }) => (
                <Route
                  element={<PlaceholderPage title={title} />}
                  key={path}
                  path={path}
                />
              ))}
            <Route element={<Navigate replace to="/" />} path="*" />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
