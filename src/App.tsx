import { lazy, Suspense, useEffect, useLayoutEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import SiteLayout from "./components/SiteLayout";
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

const pages = [
  { path: "/", title: "Home", description: "ERP-connected accounts receivable reminders with less chasing." },
  { path: "/features", title: "Features", description: "Explore Due Nudge collections features, from invoice reminders to reporting." },
  { path: "/integrations", title: "Integrations", description: "Explore Due Nudge connections for enterprise ERPs, accounting systems and in-house platforms." },
  { path: "/how-it-works", title: "How it works", description: "How Due Nudge connects invoices, reminders, approvals and payment updates." },
  { path: "/whatsapp", title: "WhatsApp", description: "WhatsApp payment reminders with customer consent and team controls." },
  { path: "/security", title: "Security", description: "How Due Nudge keeps accounting data and reminder workflows controlled." },
  { path: "/pricing", title: "Pricing", description: "Discuss Due Nudge plans and pricing with the team." },
  { path: "/demo", title: "Book a demo", description: "Request a Due Nudge demo for your collections workflow." },
  { path: "/about", title: "About", description: "Learn about Due Nudge and its accounts receivable collections platform." },
  { path: "/contact", title: "Contact", description: "Contact the Due Nudge team." },
  { path: "/privacy", title: "Privacy Policy", description: "How Due Nudge collects, uses and protects personal data." },
  { path: "/terms", title: "Terms of Use", description: "Terms that apply to use of the Due Nudge website." },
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
    const page = pages.find((candidate) => candidate.path === pathname);
    document.title = page ? `${page.title} | Due Nudge` : "Due Nudge";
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
    setMeta("property", "og:url", `${window.location.origin}${pathname}`);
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
