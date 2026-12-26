const TURNSTILE_VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_REQUEST_SIZE = 20_000;

function respond(response, status, body) {
  response.setHeader("Cache-Control", "no-store");
  return response.status(status).json(body);
}

function isRecord(value) {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    !Buffer.isBuffer(value)
  );
}

function parseBody(body) {
  if (typeof body === "string" || Buffer.isBuffer(body)) {
    try {
      return JSON.parse(body.toString());
    } catch {
      throw new Error("Request body must be valid JSON.");
    }
  }
  return body;
}

function getText(body, field, { required = false, maxLength = 2000 } = {}) {
  const value = typeof body[field] === "string" ? body[field].trim() : "";
  if (required && !value) throw new Error(`${field} is required.`);
  if (value.length > maxLength) throw new Error(`${field} is too long.`);
  return value;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function makeLeadNote(formType, fields) {
  const entries = [
    ["Enquiry type", formType === "demo" ? "Book a demo" : "Contact"],
    ["Submitted at (UTC)", new Date().toISOString()],
    ["Consent", "Given"],
    ["Country", fields.country],
    ["Topic", fields.topic],
    ["ERP / accounting system", fields.system],
    ["Other system", fields.otherSystem],
    ["Annual revenue", fields.annualRevenue],
    ["Customers billed", fields.customerCount],
    ["Invoices per month", fields.invoiceRange],
    ["Message", fields.message],
  ].filter(([, value]) => value);

  const listItems = entries
    .map(
      ([label, value]) =>
        `<li><strong>${escapeHtml(label)}</strong>: ${escapeHtml(value)}</li>`,
    )
    .join("");

  return `<p>Website enquiry submitted through the website.</p><ul>${listItems}</ul>`;
}

function validateRequest(rawBody) {
  const body = parseBody(rawBody);
  if (!isRecord(body)) throw new Error("Request body must be an object.");
  if (Buffer.byteLength(JSON.stringify(body), "utf8") > MAX_REQUEST_SIZE) {
    throw new Error("Request body is too large.");
  }

  const formType = getText(body, "formType", { required: true, maxLength: 20 });
  if (formType !== "demo" && formType !== "contact") {
    throw new Error("Unsupported form type.");
  }

  if (getText(body, "website", { maxLength: 200 })) {
    throw new Error("Request rejected.");
  }

  const fullName = getText(body, formType === "demo" ? "name" : "fullName", {
    required: true,
    maxLength: 160,
  });
  const email = getText(body, "email", { required: true, maxLength: 254 });
  const company = getText(body, "company", { required: true, maxLength: 200 });
  const phone = getText(body, "phone", {
    required: formType === "demo",
    maxLength: 60,
  });
  const country = getText(body, "country", {
    required: formType === "demo",
    maxLength: 100,
  });
  const system = getText(body, "system", {
    required: formType === "demo",
    maxLength: 200,
  });
  const otherSystem = getText(body, "otherSystem", { maxLength: 200 });
  const annualRevenue = getText(body, "annualRevenue", {
    required: formType === "demo",
    maxLength: 100,
  });
  const customerCount = getText(body, "customerCount", {
    required: formType === "demo",
    maxLength: 100,
  });
  const invoiceRange = getText(body, "invoiceRange", {
    required: formType === "demo",
    maxLength: 100,
  });
  const message = getText(body, "message", { maxLength: 2000 });
  const consent = body.consent === "on" || body.consent === true;
  const captchaToken = getText(body, "captchaToken", {
    required: true,
    maxLength: 4096,
  });

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("A valid email address is required.");
  }
  if (!consent) throw new Error("Consent is required.");
  if (system === "Other" && !otherSystem) {
    throw new Error("otherSystem is required when the selected system is Other.");
  }
  if (formType === "contact" && message.length < 20) {
    throw new Error("The contact message must be at least 20 characters.");
  }

  const fields = {
    country,
    topic: getText(body, "topic", { maxLength: 100 }),
    system,
    otherSystem,
    annualRevenue,
    customerCount,
    invoiceRange,
    message,
  };
  const [firstName, ...lastName] = fullName.split(/\s+/);
  const lead = {
    first_name: firstName,
    last_name: lastName.join(" "),
    company_name: company,
    email_id: email,
    phone,
    status: "Lead",
    notes: [{ note: makeLeadNote(formType, fields) }],
  };

  if (fields.country && fields.country !== "Other") {
    lead.country = fields.country;
  }

  return { captchaToken, formType, lead };
}

function getErpNextEndpoint(baseUrl) {
  const url = new URL(baseUrl);
  if (url.protocol !== "https:" && url.hostname !== "localhost") {
    throw new Error("ERPNEXT_URL must use HTTPS.");
  }
  if (url.search || url.hash) {
    throw new Error("ERPNEXT_URL must not include a query or fragment.");
  }
  return `${url.origin}${url.pathname.replace(/\/+$/, "")}/api/resource/Lead`;
}

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return respond(response, 405, { error: "Method not allowed." });
  }

  const {
    ERPNEXT_API_KEY: apiKey,
    ERPNEXT_API_SECRET: apiSecret,
    ERPNEXT_URL: erpNextUrl,
    TURNSTILE_SECRET_KEY: turnstileSecret,
  } = process.env;

  if (!apiKey || !apiSecret || !erpNextUrl || !turnstileSecret) {
    return respond(response, 503, {
      error: "Lead submission is not configured.",
    });
  }

  let erpNextEndpoint;
  try {
    erpNextEndpoint = getErpNextEndpoint(erpNextUrl);
  } catch {
    console.error("ERPNEXT_URL is invalid.");
    return respond(response, 503, {
      error: "Lead submission is not configured.",
    });
  }

  let submission;
  try {
    submission = validateRequest(request.body);
  } catch (error) {
    return respond(response, 400, {
      error: error instanceof Error ? error.message : "Invalid submission.",
    });
  }

  let verification;
  try {
    const result = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret: turnstileSecret,
        response: submission.captchaToken,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    verification = await result.json();
    if (!result.ok || !verification || verification.success !== true) {
      return respond(response, 403, {
        error: "Security verification failed.",
      });
    }
  } catch {
    console.error("Turnstile verification request failed.");
    return respond(response, 502, {
      error: "Security verification is temporarily unavailable.",
    });
  }

  try {
    const result = await fetch(erpNextEndpoint, {
      method: "POST",
      headers: {
        Authorization: `token ${apiKey}:${apiSecret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(submission.lead),
      signal: AbortSignal.timeout(10_000),
    });
    if (!result.ok) {
      console.error("ERPNext Lead API returned status", result.status);
      return respond(response, 502, {
        error: "Could not save your enquiry. Please try again.",
      });
    }
  } catch {
    console.error("ERPNext Lead API request failed.");
    return respond(response, 502, {
      error: "Could not save your enquiry. Please try again.",
    });
  }

  return respond(response, 201, { ok: true });
}
