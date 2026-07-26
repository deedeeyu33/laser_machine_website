import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(request: NextRequest) {
  if (process.env.PURCHASE_ENABLED !== "true") return NextResponse.json({ error: "Online purchasing is not enabled." }, { status: 404 });
  const { voltageConfirmed, applicationConfirmed, shippingRegion, termsAccepted } = await request.json();
  if (!voltageConfirmed || !applicationConfirmed || !shippingRegion || !termsAccepted) return NextResponse.json({ error: "Confirm voltage, application, shipping region, and terms before checkout." }, { status: 400 });
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_PRICE_ID) return NextResponse.json({ error: "Stripe is not configured." }, { status: 503 });
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY); const origin = request.nextUrl.origin;
  const session = await stripe.checkout.sessions.create({ mode: "payment", line_items: [{ price: process.env.STRIPE_PRICE_ID, quantity: 1 }], success_url: `${origin}/?purchase=success`, cancel_url: `${origin}/#system`, metadata: { shippingRegion, purchaseMode: process.env.PURCHASE_MODE || "full" } });
  return NextResponse.json({ url: session.url });
}
