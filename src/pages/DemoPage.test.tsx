// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import DemoPage from "./DemoPage";

afterEach(() => {
  cleanup();
  delete window.turnstile;
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("DemoPage", () => {
  it("submits a Turnstile-verified demo request to the ERPNext lead API", async () => {
    vi.stubEnv("VITE_TURNSTILE_SITE_KEY", "test-site-key");
    let provideToken: ((token: string) => void) | undefined;
    window.turnstile = {
      render(_container, options) {
        provideToken = options.callback;
        return "test-widget";
      },
      execute() {
        provideToken?.("test-captcha-token");
      },
      reset() {},
      remove() {},
    };
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response("", { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);

    render(
      <MemoryRouter initialEntries={["/demo?system=ERPNext"]}>
        <DemoPage />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText("Name"), {
      target: { value: "Maya Singh" },
    });
    fireEvent.change(screen.getByLabelText("Work email"), {
      target: { value: "maya@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Company"), {
      target: { value: "Example Ltd" },
    });
    fireEvent.change(screen.getByLabelText("Phone (include country code)"), {
      target: { value: "+91 98765 43210" },
    });
    fireEvent.change(screen.getByLabelText("Country"), {
      target: { value: "India" },
    });
    fireEvent.change(screen.getByLabelText("Annual revenue"), {
      target: { value: "$5–50M" },
    });
    fireEvent.change(screen.getByLabelText("Number of customers billed"), {
      target: { value: "1,000–10,000" },
    });
    fireEvent.change(screen.getByLabelText("Invoices per month"), {
      target: { value: "100–500" },
    });
    fireEvent.click(screen.getByRole("checkbox"));

    await waitFor(() => expect(provideToken).toBeTypeOf("function"));
    fireEvent.click(screen.getByRole("button", { name: "Book a demo" }));

    expect(
      await screen.findByText(/Your demo request has been received/),
    ).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/leads",
      expect.objectContaining({ method: "POST" }),
    );
    expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toMatchObject({
      captchaToken: "test-captcha-token",
      company: "Example Ltd",
      formType: "demo",
      invoiceRange: "100–500",
      system: "ERPNext",
      website: "",
    });
  });
});
