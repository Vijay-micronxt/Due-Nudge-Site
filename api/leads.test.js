import { afterEach, describe, expect, it, vi } from "vitest";
import handler from "./leads.js";

function configureEnvironment() {
  vi.stubEnv("ERPNEXT_URL", "https://erp.example.com");
  vi.stubEnv("ERPNEXT_API_KEY", "test-api-key");
  vi.stubEnv("ERPNEXT_API_SECRET", "test-api-secret");
  vi.stubEnv("TURNSTILE_SECRET_KEY", "test-turnstile-secret");
}

function createResponse() {
  return {
    statusCode: 0,
    body: undefined,
    headers: {},
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(statusCode) {
      this.statusCode = statusCode;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

function contactSubmission(overrides = {}) {
  return {
    formType: "contact",
    fullName: "Maya Singh",
    email: "maya@example.com",
    company: "Example Ltd",
    phone: "+91 98765 43210",
    country: "India",
    topic: "Sales & pricing",
    system: "ERPNext",
    message: "Please contact me about your accounts receivable solution.",
    consent: "on",
    website: "",
    captchaToken: "test-captcha-token",
    ...overrides,
  };
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("ERPNext lead API", () => {
  it("verifies Turnstile and creates an ERPNext Lead with enquiry details", async () => {
    configureEnvironment();
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true }),
      })
      .mockResolvedValueOnce({ ok: true, status: 201 });
    vi.stubGlobal("fetch", fetchMock);
    const response = createResponse();

    await handler(
      { method: "POST", body: contactSubmission() },
      response,
    );

    expect(response.statusCode).toBe(201);
    expect(response.body).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(String(fetchMock.mock.calls[0]?.[1].body)).toContain(
      "test-turnstile-secret",
    );
    expect(fetchMock.mock.calls[1]?.[1].headers.Authorization).toBe(
      "token test-api-key:test-api-secret",
    );

    const lead = JSON.parse(fetchMock.mock.calls[1]?.[1].body);
    expect(lead).toMatchObject({
      first_name: "Maya",
      last_name: "Singh",
      company_name: "Example Ltd",
      email_id: "maya@example.com",
      phone: "+91 98765 43210",
      country: "India",
      status: "Lead",
    });
    expect(lead.notes[0].note).toContain("Sales &amp; pricing");
    expect(lead.notes[0].note).toContain(
      "Please contact me about your accounts receivable solution.",
    );
  });

  it("rejects honeypot and failed Turnstile submissions without creating leads", async () => {
    configureEnvironment();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: false }),
    });
    vi.stubGlobal("fetch", fetchMock);
    const honeypotResponse = createResponse();

    await handler(
      {
        method: "POST",
        body: contactSubmission({ website: "bot-filled-this" }),
      },
      honeypotResponse,
    );

    expect(honeypotResponse.statusCode).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();

    const captchaResponse = createResponse();
    await handler(
      { method: "POST", body: contactSubmission() },
      captchaResponse,
    );

    expect(captchaResponse.statusCode).toBe(403);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("returns an explicit configuration error when ERPNext credentials are absent", async () => {
    vi.stubEnv("ERPNEXT_URL", "");
    vi.stubEnv("ERPNEXT_API_KEY", "");
    vi.stubEnv("ERPNEXT_API_SECRET", "");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const response = createResponse();

    await handler(
      { method: "POST", body: contactSubmission() },
      response,
    );

    expect(response.statusCode).toBe(503);
    expect(response.body).toEqual({
      error: "Lead submission is not configured.",
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
