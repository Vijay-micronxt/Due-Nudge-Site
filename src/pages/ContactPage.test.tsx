// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import ContactPage from "./ContactPage";

function renderContact(initialEntry = "/contact") {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <ContactPage />
    </MemoryRouter>,
  );
}

function fillRequiredFields() {
  fireEvent.change(screen.getByRole("textbox", { name: /Full name/ }), {
    target: { value: "Maya Singh" },
  });
  fireEvent.change(screen.getByRole("textbox", { name: /Work email/ }), {
    target: { value: "maya@example.com" },
  });
  fireEvent.change(screen.getByRole("textbox", { name: "Company" }), {
    target: { value: "Example Ltd" },
  });
  fireEvent.change(screen.getByRole("textbox", { name: /Message/ }), {
    target: {
      value: "Please contact me about your security and privacy controls.",
    },
  });
  fireEvent.click(screen.getByRole("checkbox"));
}

afterEach(() => {
  cleanup();
  delete window.turnstile;
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("ContactPage", () => {
  it("preselects query topics, validates required fields, blocks honeypot submissions, and submits", async () => {
    const warning = vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.stubEnv("VITE_TURNSTILE_SITE_KEY", "test-site-key");
    let provideToken: ((token: string) => void) | undefined;
    window.turnstile = {
      render(_container, options) {
        provideToken = options.callback;
        return "test-widget";
      },
      execute() {
        provideToken?.("test-token");
      },
      reset() {},
      remove() {},
    };
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response("", { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);
    const { container } = renderContact("/contact?topic=security");

    expect(
      (screen.getByLabelText("Topic") as HTMLSelectElement).value,
    ).toBe("Security & privacy");

    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(await screen.findByText("Full name is required.")).toBeTruthy();

    fillRequiredFields();
    const honeypot = container.querySelector<HTMLInputElement>(
      'input[name="website"]',
    );
    if (!honeypot) throw new Error("Contact honeypot input was not rendered.");
    fireEvent.change(honeypot, { target: { value: "filled-by-bot" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(warning).toHaveBeenCalled();
    expect(screen.queryByText("Thanks, Maya.")).toBeNull();

    fireEvent.change(honeypot, { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(await screen.findByText("Thanks, Maya.")).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/leads",
      expect.objectContaining({ method: "POST" }),
    );
    expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toMatchObject({
      captchaToken: "test-token",
      formType: "contact",
      topic: "Security & privacy",
      website: "",
    });
  }, 20_000);

  it("requires a Turnstile site key before submission", async () => {
    vi.stubEnv("VITE_TURNSTILE_SITE_KEY", "");
    renderContact();
    fillRequiredFields();

    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(
      await screen.findByText(/security verification isn't configured yet/),
    ).toBeTruthy();
  });

  it("sends a Turnstile token and reports API failures", async () => {
    vi.stubEnv("VITE_TURNSTILE_SITE_KEY", "test-site-key");
    let provideToken: ((token: string) => void) | undefined;
    window.turnstile = {
      render(_container, options) {
        provideToken = options.callback;
        return "test-widget";
      },
      execute() {
        provideToken?.("test-token");
      },
      reset() {},
      remove() {},
    };
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response("", { status: 503 }));
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(console, "error").mockImplementation(() => {});
    renderContact();
    fillRequiredFields();

    await waitFor(() => expect(provideToken).toBeTypeOf("function"));
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));

    expect(
      await screen.findByText(/Something went wrong sending your message/),
    ).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe("/api/leads");
    const request = fetchMock.mock.calls[0]?.[1];
    expect(JSON.parse(String(request?.body))).toMatchObject({
      captchaToken: "test-token",
      formType: "contact",
      topic: "",
      system: "",
    });
  });
});
