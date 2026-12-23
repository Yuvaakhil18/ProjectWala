import { NextResponse } from "next/server";

export const runtime = "nodejs";

const inbox = "projectwala45@gmail.com";
const emailPattern = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9-]+(?:\.[A-Z0-9-]+)+$/i;

function response(message: string, status: number) {
  return NextResponse.json({ message }, { status });
}

function publicHost(request: Request) {
  return request.headers.get("host") || new URL(request.url).host;
}

async function sendMail(token: string, to: string, subject: string, body: string, replyTo?: string) {
  const headers = [
    `From: ProjectWala <${inbox}>`,
    `To: ${to}`,
    `Subject: ${subject}`,
    ...(replyTo ? [`Reply-To: ${replyTo}`] : []),
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
  ];
  const encodedBody = Buffer.from(body, "utf8").toString("base64").match(/.{1,76}/g)?.join("\r\n") ?? "";
  const raw = Buffer.from(headers.join("\r\n") + "\r\n\r\n" + encodedBody).toString("base64url");
  const result = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ raw }),
    cache: "no-store",
  });
  if (!result.ok) {
    console.error("ProjectWala Gmail send rejected", { status: result.status });
    throw new Error("Mail delivery failed");
  }
}

export async function POST(request: Request) {
  const { GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REFRESH_TOKEN, TURNSTILE_SECRET_KEY } = process.env;
  if (!GMAIL_CLIENT_ID || !GMAIL_CLIENT_SECRET || !GMAIL_REFRESH_TOKEN ||
      (process.env.NODE_ENV === "production" && !TURNSTILE_SECRET_KEY)) {
    const missing = ["GMAIL_CLIENT_ID", "GMAIL_CLIENT_SECRET", "GMAIL_REFRESH_TOKEN",
      ...(process.env.NODE_ENV === "production" ? ["TURNSTILE_SECRET_KEY"] : [])]
      .filter(name => !process.env[name]);
    console.error("ProjectWala missing environment variables", missing);
    return response("Email service is not configured.", 503);
  }
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== publicHost(request)) return response("origin_mismatch", 403);
  if (Number(request.headers.get("content-length") || 0) > 20000) return response("Request too large.", 413);

  let stage = "request";
  try {
    const raw = await request.text();
    if (raw.length > 20000) return response("Request too large.", 413);
    const data = JSON.parse(raw) as Record<string, unknown>;
    if (!data || typeof data !== "object" || Array.isArray(data)) return response("Invalid request.", 400);
    const field = (key: string) => typeof data[key] === "string" ? (data[key] as string).trim() : "";
    const name = field("name"), email = field("email"), title = field("title"), description = field("description");
    if (name.length < 2 || name.length > 120 || email.length > 254 || !emailPattern.test(email) ||
        title.length < 3 || title.length > 200 || description.length < 30 || description.length > 8000) {
      return response("Please check your details.", 400);
    }
    if (TURNSTILE_SECRET_KEY) {
      stage = "turnstile";
      const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        body: new URLSearchParams({ secret: TURNSTILE_SECRET_KEY, response: field("cf-turnstile-response") }),
        cache: "no-store",
      });
      const result = await verification.json() as { success: boolean; hostname?: string };
      if (!verification.ok || !result.success || result.hostname !== publicHost(request).split(":")[0]) {
        console.error("ProjectWala spam verification failed", { status: verification.status, success: result.success, hostnameMatches: result.hostname === publicHost(request).split(":")[0] });
        return response("spam_check_failed", 400);
      }
    }
    stage = "gmail_auth";
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      body: new URLSearchParams({
        client_id: GMAIL_CLIENT_ID, client_secret: GMAIL_CLIENT_SECRET,
        refresh_token: GMAIL_REFRESH_TOKEN, grant_type: "refresh_token",
      }),
      cache: "no-store",
    });
    const tokenData = await tokenResponse.json() as { access_token?: string };
    if (!tokenResponse.ok || !tokenData.access_token) {
      console.error("ProjectWala Gmail authentication rejected", { status: tokenResponse.status });
      throw new Error("Mail authentication failed");
    }
    const details = [
      `Name: ${name}`, `Email: ${email}`, `Project: ${title}`,
      ...["domain", "deadline", "features", "technologies", "budget", "assistance", "notes"]
        .filter(key => field(key)).map(key => `${key}: ${field(key)}`),
      `Description: ${description}`,
    ].join("\n\n");
    stage = "gmail_send";
    await sendMail(tokenData.access_token, inbox, "New ProjectWala enquiry", details, email);
    try {
      await sendMail(tokenData.access_token, email, "ProjectWala enquiry received",
        `Hi ${name},\n\nWe received your enquiry for "${title}". Our team will review your details and get back to you.\n\nThank you,\nProjectWala`, inbox);
    } catch {
      console.error("ProjectWala acknowledgement delivery failed");
    }
    return response("Enquiry received.", 201);
  } catch {
    console.error("ProjectWala enquiry processing failed", { stage });
    return response("processing_failed", 502);
  }
}
