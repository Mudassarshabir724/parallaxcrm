import { NextResponse } from "next/server";

export const runtime = "nodejs";

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot field. Real visitors never fill it in.
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name || "").trim().slice(0, 120);
  const email = String(body.email || "").trim().slice(0, 160);
  const phone = String(body.phone || "").trim().slice(0, 40);
  const subject = String(body.subject || "").trim().slice(0, 160);
  const message = String(body.message || "").trim().slice(0, 4000);

  if (!name || !emailOk(email) || !phone) {
    return NextResponse.json(
      { error: "Please provide your name, a valid email and a phone number." },
      { status: 400 }
    );
  }

  // TODO: deliver the lead. Examples: send with Resend or Nodemailer, post to a CRM,
  // or forward to a Slack webhook. Until then it is written to the server log.
  console.log("New contact request", { name, email, phone, subject, message });

  return NextResponse.json({ ok: true });
}
