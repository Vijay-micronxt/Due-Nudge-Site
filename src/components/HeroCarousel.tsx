import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type FocusEvent,
  type TouchEvent,
} from "react";
import { Link } from "react-router-dom";
import { heroSlides, type HeroSlide } from "../content/heroSlides";
import { Button, SampleDataLabel } from "./ui";

const SLIDE_DURATION = 6000;
const SLIDE_TRANSITION = 400;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function SlideLayer({
  slide,
  index,
  total,
  exiting = false,
  entering = false,
  reducedMotion,
}: {
  slide: HeroSlide;
  index: number;
  total: number;
  exiting?: boolean;
  entering?: boolean;
  reducedMotion: boolean;
}) {
  const Mockup = slide.Mockup;

  return (
    <div
      aria-hidden={exiting || undefined}
      aria-label={`${index + 1} of ${total}: ${slide.title}`}
      aria-roledescription="slide"
      className={`h-full ${exiting ? "absolute inset-0 z-10" : "relative z-20"} ${
        !reducedMotion && exiting ? "hero-carousel-exit" : ""
      } ${!reducedMotion && entering ? "hero-carousel-enter" : ""}`}
      inert={exiting}
      role="group"
    >
      <Suspense
        fallback={
          <div
            aria-label="Loading sample preview"
            className="flex h-full items-center justify-center rounded border border-line bg-white text-sm text-secondary"
            role="status"
          >
            Loading preview…
          </div>
        }
      >
        <Mockup />
      </Suspense>
    </div>
  );
}

export default function HeroCarousel({
  slides = heroSlides,
}: {
  slides?: HeroSlide[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [visitedIndexes, setVisitedIndexes] = useState(() => new Set([0]));
  const [pointerOver, setPointerOver] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [documentHidden, setDocumentHidden] = useState(
    () => typeof document !== "undefined" && document.visibilityState === "hidden",
  );
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const [userPaused, setUserPaused] = useState(prefersReducedMotion);
  const [announcement, setAnnouncement] = useState("");
  const [announceUserChange, setAnnounceUserChange] = useState(false);
  const [progressRun, setProgressRun] = useState(0);
  const activeIndexRef = useRef(0);
  const transitionTimeoutRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const pointerInteractionRef = useRef(false);
  const isPaused = userPaused || pointerOver || focusWithin || documentHidden;
  const activeSlide = slides[activeIndex];

  const selectSlide = useCallback(
    (requestedIndex: number, userInitiated = true) => {
      const nextIndex = (requestedIndex + slides.length) % slides.length;
      const previous = activeIndexRef.current;
      if (nextIndex === previous) return;

      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
      setPreviousIndex(reducedMotion ? null : previous);
      setVisitedIndexes((visited) => new Set(visited).add(nextIndex));
      setAnnouncement(userInitiated ? slides[nextIndex].title : "");
      setAnnounceUserChange(userInitiated);

      if (transitionTimeoutRef.current !== null) {
        window.clearTimeout(transitionTimeoutRef.current);
      }

      if (reducedMotion) return;
      transitionTimeoutRef.current = window.setTimeout(
        () => setPreviousIndex(null),
        SLIDE_TRANSITION,
      );
    },
    [reducedMotion, slides],
  );

  useEffect(() => {
    if (isPaused) return;

    setProgressRun((run) => run + 1);
    const interval = window.setInterval(
      () => selectSlide(activeIndexRef.current + 1, false),
      SLIDE_DURATION,
    );
    return () => window.clearInterval(interval);
  }, [isPaused, selectSlide]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => {
      setReducedMotion(query.matches);
      if (query.matches) setUserPaused(true);
    };

    query.addEventListener("change", updatePreference);
    return () => query.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const updateVisibility = () =>
      setDocumentHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(
    () => () => {
      if (transitionTimeoutRef.current !== null) {
        window.clearTimeout(transitionTimeoutRef.current);
      }
    },
    [],
  );

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectSlide(activeIndexRef.current + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectSlide(activeIndexRef.current - 1);
    }
  }

  function handlePointerEnter(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "touch") setPointerOver(true);
  }

  function handlePointerLeave(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "touch") setPointerOver(false);
  }

  function handleBlur(event: FocusEvent<HTMLElement>) {
    const nextTarget = event.relatedTarget;
    if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
      setFocusWithin(false);
    }
  }

  function handlePointerDown() {
    pointerInteractionRef.current = true;
    setFocusWithin(false);
  }

  function handlePointerUp() {
    pointerInteractionRef.current = false;
  }

  function handleTouchStart(event: TouchEvent<HTMLElement>) {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLElement>) {
    const startX = touchStartXRef.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartXRef.current = null;
    if (startX === null || endX === undefined) return;

    const distance = endX - startX;
    if (Math.abs(distance) < 50) return;
    selectSlide(activeIndexRef.current + (distance < 0 ? 1 : -1));
  }

  return (
    <section
      aria-label="Due Nudge advantages"
      aria-roledescription="carousel"
      className="touch-pan-y px-5 py-12 sm:px-8 sm:py-16 lg:py-20"
      onBlurCapture={handleBlur}
      onFocusCapture={() => {
        if (!pointerInteractionRef.current) setFocusWithin(true);
      }}
      onKeyDown={handleKeyDown}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDownCapture={handlePointerDown}
      onPointerUpCapture={handlePointerUp}
      onTouchEnd={handleTouchEnd}
      onTouchStart={handleTouchStart}
      role="region"
      tabIndex={0}
    >
      <div className="mx-auto grid w-full max-w-content items-center gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] lg:gap-10">
        <div className="min-w-0">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand">
            Accounts receivable automation
          </p>
          <h1 className="max-w-xl text-3xl font-semibold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Get paid on time, without the awkward follow-ups.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
            Due Nudge reads your invoices from your ERP every morning and sends the
            right reminder on WhatsApp or email — with your approval, your wording and
            your numbers.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button className="w-full sm:w-auto" to="/demo">
              Book a demo
            </Button>
            <Button
              className="w-full sm:w-auto"
              to="/how-it-works"
              variant="secondary"
            >
              See how it works
            </Button>
          </div>
          <div className="relative mt-7 h-[11.5rem] overflow-hidden sm:h-40 lg:mt-8">
            {previousIndex !== null && (
              <div
                aria-hidden="true"
                className={`absolute inset-0 z-10 ${
                  reducedMotion ? "" : "hero-carousel-exit"
                }`}
                inert
              >
                <h2 className="text-xl font-semibold leading-tight text-ink sm:text-2xl">
                  {slides[previousIndex].title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {slides[previousIndex].text}
                </p>
                <span className="mt-2 inline-flex min-h-9 items-center text-sm font-semibold text-brand">
                  Learn more <span aria-hidden="true" className="ml-1">→</span>
                </span>
              </div>
            )}
            <div
              aria-live="off"
              className={`relative z-20 ${
                reducedMotion ? "" : "hero-carousel-enter"
              }`}
              key={activeIndex}
            >
              <h2 className="text-xl font-semibold leading-tight text-ink sm:text-2xl">
                {activeSlide.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {activeSlide.text}
              </p>
              <Link
                className="mt-2 inline-flex min-h-9 items-center text-sm font-semibold text-brand hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                to={activeSlide.href}
              >
                Learn more <span aria-hidden="true" className="ml-1">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <div
            aria-label={`${activeSlide.title} sample mock-up`}
            className="h-[27rem] overflow-hidden rounded border border-line bg-white sm:h-[30rem] lg:h-[34rem]"
            role="group"
          >
            <div className="flex h-12 items-center justify-between gap-2 border-b border-line bg-grey px-3 sm:px-4">
              <div aria-hidden="true" className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-line" />
                <span className="size-2.5 rounded-full bg-line" />
                <span className="size-2.5 rounded-full bg-line" />
              </div>
              <span className="text-xs font-semibold text-ink">Due Nudge</span>
              <SampleDataLabel />
            </div>
            <div className="relative h-[calc(100%-3rem)] p-3 sm:p-4">
              {previousIndex !== null && visitedIndexes.has(previousIndex) && (
                <SlideLayer
                  exiting
                  index={previousIndex}
                  reducedMotion={reducedMotion}
                  slide={slides[previousIndex]}
                  total={slides.length}
                />
              )}
              <SlideLayer
                entering={previousIndex !== null}
                index={activeIndex}
                key={activeIndex}
                reducedMotion={reducedMotion}
                slide={activeSlide}
                total={slides.length}
              />
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div aria-label="Choose a slide" className="flex min-w-0 flex-1 gap-1.5">
              {slides.map(({ title }, index) => (
                <button
                  aria-current={index === activeIndex ? "true" : undefined}
                  aria-label={title}
                  className="flex min-h-11 min-w-0 flex-1 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  key={title}
                  onClick={() => selectSlide(index)}
                  type="button"
                >
                  <span className="block h-1 w-full overflow-hidden rounded-full bg-line">
                    <span
                      className={`hero-carousel-progress-fill ${
                        index === activeIndex
                          ? isPaused
                            ? "hero-carousel-progress-paused"
                            : "hero-carousel-progress-running"
                          : ""
                      } ${reducedMotion ? "hero-carousel-progress-reduced" : ""}`}
                      key={index === activeIndex ? `${index}-${progressRun}` : index}
                    />
                  </span>
                </button>
              ))}
            </div>
            <div aria-label="Carousel controls" className="flex shrink-0 items-center gap-1">
              <button
                aria-label="Previous slide"
                className="inline-flex size-11 items-center justify-center rounded border border-line bg-white text-ink hover:bg-grey focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                onClick={() => selectSlide(activeIndexRef.current - 1)}
                type="button"
              >
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button
                aria-label={userPaused ? "Play slides" : "Pause slides"}
                aria-pressed={userPaused}
                className="inline-flex size-11 items-center justify-center rounded border border-line bg-white text-ink hover:bg-grey focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                onClick={() => setUserPaused((paused) => !paused)}
                type="button"
              >
                {userPaused ? (
                  <Play aria-hidden="true" className="size-4" />
                ) : (
                  <Pause aria-hidden="true" className="size-4" />
                )}
              </button>
              <button
                aria-label="Next slide"
                className="inline-flex size-11 items-center justify-center rounded border border-line bg-white text-ink hover:bg-grey focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                onClick={() => selectSlide(activeIndexRef.current + 1)}
                type="button"
              >
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <p aria-live={announceUserChange ? "polite" : "off"} className="sr-only">
        {announcement}
      </p>
    </section>
  );
}
