// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import SecurityPage from "./SecurityPage";

describe("SecurityPage privacy responsibilities", () => {
  it("clarifies ERPNext's role without claiming it guarantees GDPR or DPDP compliance", () => {
    render(
      <MemoryRouter>
        <SecurityPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        name: "Privacy responsibilities by deployment",
      }),
    ).toBeTruthy();
    expect(
      screen.getByText(
        /ERPNext can provide controls, but it does not make an implementation compliant by itself/,
      ),
    ).toBeTruthy();
    expect(
      screen.getByText(/Due Nudge does not certify your organization as GDPR- or DPDP-compliant/),
    ).toBeTruthy();
    expect(
      screen.getByText(/Dedicated automated retention and data-subject request tools/),
    ).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/Finero/i);
  });
});
