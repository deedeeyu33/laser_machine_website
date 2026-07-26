import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rateLimit";

const schema = z.object({
  name: z.string().trim().min(2).max(100), company: z.string().trim().max(150).optional().default(""),
  email: z.string().trim().email().max(200), phone: z.string().trim().max(50).optional().default(""),
  application: z.string().trim().min(3).max(300), message: z.string().trim().max(5000).optional().default(""),
  baseMaterial: z.string().trim().max(200).optional().default(""), currentMethod: z.string().trim().max(300).optional().default(""),
  frequency: z.string().trim().max(100).optional().default(""), timeline: z.string().trim().max(100).optional().default(""),
  mediaLink: z.union([z.literal(""), z.string().url().max(1000)]).optional().default(""), calculator: z.string().max(10000).optional().default(""),
  website: z.string().max(0), consent: z.literal("true"),
});
const esc = (value: string) => value.replace(/[&<>"']/g, (c) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[c]!));

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!checkRateLimit(ip)) return NextResponse.json({ error: "Too many requests. Please wait a few minutes and try again." }, { status: 429 });
  let body: unknown; try { body = await request.json(); } catch { return NextResponse.json({ error: "The request could not be read." }, { status: 400 }); }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please correct the highlighted fields.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  const { RESEND_API_KEY, INQUIRY_TO_EMAIL, INQUIRY_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !INQUIRY_TO_EMAIL || !INQUIRY_FROM_EMAIL) return NextResponse.json({ error: "Email delivery is not configured yet. Please contact the business directly once a public email is published." }, { status: 503 });
  const d = parsed.data; const rows = Object.entries(d).filter(([k,v]) => !["website","consent"].includes(k) && v).map(([k,v]) => `<tr><th align="left" valign="top">${esc(k)}</th><td>${esc(String(v))}</td></tr>`).join("");
  const resend = new Resend(RESEND_API_KEY); const subject = `New Laser Cleaning Inquiry — ${d.company} — ${d.application}`;
  try {
    await resend.emails.send({ from: INQUIRY_FROM_EMAIL, to: INQUIRY_TO_EMAIL, replyTo: d.email, subject, html: `<h1>${esc(subject)}</h1><table cellpadding="8" border="1" cellspacing="0">${rows}</table>` });
    await resend.emails.send({ from: INQUIRY_FROM_EMAIL, to: d.email, subject: "We received your laser cleaning application review", html: `<p>Hello ${esc(d.name)},</p><p>Thank you for sending details about ${esc(d.application)}. Your request has been received for review. We will follow up by email.</p><p>PolyBonda</p>` });
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: "Email delivery failed. Your entries are still in the form—please try again." }, { status: 502 }); }
}
