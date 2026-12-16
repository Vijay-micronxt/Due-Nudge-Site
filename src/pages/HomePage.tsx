import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Section, SectionHeading } from "../components/ui";
import HeroCarousel from "../components/HeroCarousel";
import {
  connectorAvailabilityNote,
  integrationGroups,
} from "../config/site";
import {
  HomeProcessSteps,
  WhyTeamsSwitch,
} from "../components/HowItWorksSections";
import {
  ClosingCTA,
  HomeFAQ,
  ReportsPreview,
  TestimonialsAndResults,
} from "../components/HomeEndSections";
import {
  AutomationSafety,
  WhatsAppSpotlight,
} from "../components/WhatsAppSections";

const FeatureTabs = lazy(() => import("../components/FeatureTabs"));

function LazyFeatureTabs() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-[64rem] lg:min-h-[52rem]" ref={containerRef}>
      {shouldLoad && (
        <Suspense
          fallback={
            <div
              aria-label="Loading features"
              className="min-h-[64rem] lg:min-h-[52rem]"
              role="status"
            />
          }
        >
          <FeatureTabs />
        </Suspense>
      )}
    </div>
  );
}

function IntegrationStrip() {
  return (
    <Section className="py-14 sm:py-16" variant="grey">
      <div className="flex flex-col gap-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            className="!mb-0"
            title="Connects with the ERP you already run"
          />
          <Link
            className="mb-1 inline-flex min-h-11 items-center self-start text-sm font-semibold text-brand hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:self-auto"
            to="/integrations"
          >
            See integrations <span aria-hidden="true" className="ml-1">→</span>
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {integrationGroups.map(({ title, systems }) => (
            <section aria-label={title} key={title}>
              <h3 className="mb-3 text-sm font-semibold text-ink">{title}</h3>
              {title === "Custom / in-house ERP" ? (
                <p className="rounded border border-line bg-white px-4 py-3 text-sm text-ink">
                  Via API or scheduled export
                </p>
              ) : (
                <ul className="flex flex-wrap gap-2">
                  {systems.map(({ name }) => (
                    <li
                      className="rounded border border-line bg-white px-3 py-2 text-sm font-medium text-ink"
                      key={name}
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <p className="border-t border-line pt-5 text-sm text-secondary">
          {connectorAvailabilityNote}
        </p>
      </div>
    </Section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <IntegrationStrip />
      <WhyTeamsSwitch />
      <HomeProcessSteps />
      <LazyFeatureTabs />
      <WhatsAppSpotlight />
      <AutomationSafety />
      <ReportsPreview />
      <TestimonialsAndResults />
      <HomeFAQ />
      <ClosingCTA />
    </>
  );
}
