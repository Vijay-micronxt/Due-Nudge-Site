// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import HowItWorksPage from "./HowItWorksPage";

describe("HowItWorksPage", () => {
  it("explains the automated collections loop and its human controls", () => {
    render(
      <MemoryRouter>
        <HowItWorksPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "From ERP invoice to paid—with follow-ups on your rules",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Keep receivables up to date" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Set your collection rules" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Reminders run on schedule" }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        name: "Payments are verified and chasing stops",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        name: "Start with approvals. Automate more as trust grows.",
      }),
    ).toBeTruthy();
    expect(
      screen
        .getByRole("link", { name: "Explore automation controls" })
        .getAttribute("href"),
    ).toBe("/security#control");
  });
});
