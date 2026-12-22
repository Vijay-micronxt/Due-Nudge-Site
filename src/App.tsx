import { lazy, Suspense, useEffect, useLayoutEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import SiteLayout from "./components/SiteLayout";
import {
  getPageMetadata,
  productName,
  siteUrl,
  sitePages,
} from "./content/pageMetadata";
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
    const page = getPageMetadata(pathname);
    document.title = page
      ? `${page.title} | ${productName}`
      : `${productName} | Accounts receivable automation`;
    const description =
      page?.description ?? `${productName} accounts receivable reminders.`;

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
    setMeta("property", "og:url", `${siteUrl}${pathname}`);
    setMeta("property", "og:locale", "en_IN");
    setMeta("property", "og:site_name", productName);

    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", document.title);
    setMeta("name", "twitter:description", description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = `${siteUrl}${pathname}`;

    const schemaId = "route-breadcrumb-schema";
    document.getElementById(schemaId)?.remove();
    if (pathname !== "/") {
      const breadcrumbSchema = document.createElement("script");
      breadcrumbSchema.id = schemaId;
      breadcrumbSchema.type = "application/ld+json";
      const position = [
        { name: "Home", item: `${siteUrl}/` },
        {
          name: page?.title ?? "Page",
          item: `${siteUrl}${pathname}`,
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
            {sitePages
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
