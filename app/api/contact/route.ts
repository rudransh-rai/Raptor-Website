import type { NextRequest } from "next/server";
import { contactSchema } from "@/lib/validations/contact";
import { buildContactEmail } from "@/lib/email-template";
import { getResend } from "@/lib/resend";

// ─── In-memory rate limiter ──────────────────────────────────────────────────
// Tracks submission timestamps per IP. Replace with Redis/Upstash in production
// for persistence across serverless instances.
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX = 3;            // max submissions per window per IP

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) return true;
  rateLimitMap.set(ip, [...timestamps, now]);
  return false;
}

// ─── Spam signals ────────────────────────────────────────────────────────────
function looksLikeSpam(message: string): boolean {
  const spamPatterns = [
    /\b(viagra|casino|crypto|bitcoin|loan|lottery|winner|prize)\b/i,
    /(https?:\/\/[^\s]{4,}.*){3,}/i, // 3+ URLs in message
    /(.)\1{9,}/,                       // 10+ repeated characters
  ];
  return spamPatterns.some((p) => p.test(message));
}

// ─── Cloudflare Turnstile verification ───────────────────────────────────────
// To enable:
//  1. Create a Turnstile widget at https://dash.cloudflare.com → Turnstile
//  2. Set TURNSTILE_SECRET_KEY in .env.local
//  3. Set NEXT_PUBLIC_TURNSTILE_SITE_KEY in .env.local
//  4. Add @marsidev/react-turnstile to the client form and pass the token
//  5. Uncomment the block below
//
// async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
//   const res = await fetch(
//     "https://challenges.cloudflare.com/turnstile/v0/siteverify",
//     {
//       method: "POST",
//       headers: { "Content-Type": "application/x-www-form-urlencoded" },
//       body: new URLSearchParams({
//         secret: process.env.TURNSTILE_SECRET_KEY ?? "",
//         response: token,
//         remoteip: ip,
//       }),
//     }
//   );
//   const json = await res.json();
//   return json.success === true;
// }

export async function POST(request: NextRequest) {
  // ── IP extraction ──────────────────────────────────────────────────────────
  // Trusts x-forwarded-for as set by the hosting platform's edge network.
  // Safe on Vercel — its edge overwrites this header and never forwards a
  // client-supplied value. If this is ever self-hosted behind a different
  // (or no) reverse proxy, this header becomes client-controlled and the
  // rate limit below can be trivially bypassed by rotating it — the proxy
  // must be configured to strip incoming x-forwarded-for before it reaches
  // this app, or this should read a different, proxy-verified source.
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  // ── Rate limit ─────────────────────────────────────────────────────────────
  if (isRateLimited(ip)) {
    return Response.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429 }
    );
  }

  // ── Parse body ─────────────────────────────────────────────────────────────
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  // ── Server-side validation ─────────────────────────────────────────────────
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json(
      { error: "Validation failed.", issues: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  const data = parsed.data;

  // ── Spam check ─────────────────────────────────────────────────────────────
  if (looksLikeSpam(data.message)) {
    // Return 200 to avoid leaking the filter to bots
    return Response.json({ ok: true });
  }

  // ── Cloudflare Turnstile (uncomment when ready) ────────────────────────────
  // const token = (body as Record<string, unknown>).turnstileToken;
  // if (typeof token !== "string" || !(await verifyTurnstile(token, ip))) {
  //   return Response.json({ error: "CAPTCHA verification failed." }, { status: 403 });
  // }

  // ── Env guards ─────────────────────────────────────────────────────────────
  const receiver = process.env.CONTACT_RECEIVER;
  console.log("[contact] env check — receiver:", !!receiver, "key:", !!process.env.RESEND_API_KEY);
  if (!receiver || !process.env.RESEND_API_KEY) {
    console.error("[contact] Missing CONTACT_RECEIVER or RESEND_API_KEY env var");
    return Response.json(
      { error: "Server configuration error. Please try again later." },
      { status: 500 }
    );
  }

  // ── Send email ─────────────────────────────────────────────────────────────
  const submittedAt = new Date().toLocaleString("en-US", {
    timeZone: "UTC",
    dateStyle: "full",
    timeStyle: "short",
  }) + " UTC";

  const html = buildContactEmail(data, submittedAt);

  const emailFrom = process.env.EMAIL_FROM || "onboarding@resend.dev";

  console.log("[contact] calling Resend, to:", receiver);
  const { error } = await getResend().emails.send({
    from: `Raptor Technologies Website <${emailFrom}>`,
    to: receiver,
    replyTo: data.email,
    subject: `New Website Inquiry — ${data.fullName}`,
    html,
  });

  if (error) {
    console.error("[contact] Resend error:", JSON.stringify(error));
    return Response.json(
      { error: "Failed to send message. Please try again." },
      { status: 502 }
    );
  }

  console.log("[contact] email sent successfully");
  return Response.json({ ok: true }, { status: 200 });
}

// Block all other HTTP methods
export async function GET() {
  return Response.json({ error: "Method not allowed." }, { status: 405 });
}
