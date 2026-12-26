// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import IntegrationsPage from "./IntegrationsPage";

describe("IntegrationsPage", () => {
  it("explains data scope and links ERPNext to its tailored integration page", () => {
    render(
      <MemoryRouter>
        <IntegrationsPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Connect to the ERP or accounting system you already run",
      }),
    ).toBeTruthy();
    expect(
      screen.getByRole("heading", {
        name: "Use the records collections actually needs",
      }),
    ).toBeTruthy();
    expect(
      screen
        .getByRole("link", { name: "Explore ERPNext workflows" })
        .getAttribute("href"),
    ).toBe("/integrations/erpnext");
    expect(
      screen.getByRole("heading", {
        name: "ERP and accounting integration FAQs",
      }),
    ).toBeTruthy();
    expect(
      screen.getByText(/a listing does not guarantee that a connector is available/),
    ).toBeTruthy();
  });
});
