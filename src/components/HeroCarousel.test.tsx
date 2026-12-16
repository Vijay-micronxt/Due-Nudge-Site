import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import HeroCarousel from "./HeroCarousel";
import type { HeroSlide } from "../content/heroSlides";

function TestMockup() {
  return <p>Product mock-up</p>;
}

const slides: HeroSlide[] = [
  { title: "First advantage", text: "First description.", href: "/", Mockup: TestMockup },
  { title: "Second advantage", text: "Second description.", href: "/", Mockup: TestMockup },
  { title: "Third advantage", text: "Third description.", href: "/", Mockup: TestMockup },
];

function mediaQueryList(matches: boolean): MediaQueryList {
  return {
    matches,
    media: "(prefers-reduced-motion: reduce)",
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(() => true),
  };
}

function renderCarousel() {
  return render(
    <MemoryRouter>
      <HeroCarousel slides={slides} />
    </MemoryRouter>,
  );
}

function expectSlide(index: number, title: string) {
  expect(
    screen.getByRole("group", {
      name: `${index} of ${slides.length}: ${title}`,
    }),
  ).toBeTruthy();
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("matchMedia", vi.fn(() => mediaQueryList(false)));
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("HeroCarousel", () => {
  it("auto-advances every six seconds and loops", () => {
    renderCarousel();
    expectSlide(1, "First advantage");

    act(() => vi.advanceTimersByTime(6000));
    expectSlide(2, "Second advantage");

    act(() => vi.advanceTimersByTime(12000));
    expectSlide(1, "First advantage");
  });

  it("pauses while hovered, focused, or the document is hidden", () => {
    renderCarousel();
    const region = screen.getByRole("region", { name: "Due Nudge advantages" });

    fireEvent.pointerEnter(region, { pointerType: "mouse" });
    act(() => vi.advanceTimersByTime(6000));
    expectSlide(1, "First advantage");

    fireEvent.pointerLeave(region, { pointerType: "mouse" });
    const nextButton = screen.getByRole("button", { name: "Next slide" });
    fireEvent.focus(nextButton);
    act(() => vi.advanceTimersByTime(6000));
    expectSlide(1, "First advantage");

    fireEvent.blur(nextButton);
    const visibility = vi.spyOn(document, "visibilityState", "get");
    visibility.mockReturnValue("hidden");
    fireEvent(document, new Event("visibilitychange"));
    act(() => vi.advanceTimersByTime(6000));
    expectSlide(1, "First advantage");

    visibility.mockReturnValue("visible");
    fireEvent(document, new Event("visibilitychange"));
    act(() => vi.advanceTimersByTime(6000));
    expectSlide(2, "Second advantage");
  });

  it("starts paused for reduced motion while retaining manual controls", () => {
    vi.stubGlobal("matchMedia", vi.fn(() => mediaQueryList(true)));
    renderCarousel();

    expect(screen.getByRole("button", { name: "Play slides" })).toBeTruthy();
    act(() => vi.advanceTimersByTime(12000));
    expectSlide(1, "First advantage");

    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expectSlide(2, "Second advantage");
  });

  it("supports arrow keys and slide indicator buttons", () => {
    renderCarousel();
    const region = screen.getByRole("region", { name: "Due Nudge advantages" });

    fireEvent.keyDown(region, { key: "ArrowRight" });
    expectSlide(2, "Second advantage");
    fireEvent.keyDown(region, { key: "ArrowLeft" });
    expectSlide(1, "First advantage");

    fireEvent.click(screen.getByRole("button", { name: "Third advantage" }));
    expectSlide(3, "Third advantage");
  });
});
