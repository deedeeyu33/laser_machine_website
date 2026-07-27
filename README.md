# PolyBonda industrial laser cleaning website

Responsive Next.js website for a single 300 W laser cleaning system. Product truth is centralized under `content/`; unverified business information is explicitly withheld or marked with TODO comments.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open `http://localhost:3000`. Run `npm run typecheck`, `npm test`, and `npm run build` before deployment.

## Inquiry email

Set `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL`, and `RESEND_API_KEY`. The sender must be authorized in Resend. Without these values, the API returns a clear configuration error and retains form entries in the browser.

The endpoint validates all fields server-side, rejects a honeypot, rate-limits by forwarded IP, sends the complete inquiry to the business, sends a customer confirmation, and includes calculator data when supplied. Direct media upload is intentionally unavailable until object storage is configured; customers can submit a shared-file link.

## Purchasing

Purchasing is disabled by default in both public and server environment flags. Before enabling it:

1. Confirm and publish price or deposit amount, exact model, voltage options, package contents, lead time, shipping region/policy, cancellation/return terms, and warranty.
2. Obtain counsel-approved terms and privacy policy.
3. Set `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, and `PURCHASE_MODE`.
4. Review and approve the purchase-confirmation screen, then set server `PURCHASE_ENABLED=true` and public `NEXT_PUBLIC_PURCHASE_ENABLED=true`.

Do not enable the public flag alone. Hosted Stripe Checkout is the only payment path; no card data is collected by this website.

## Media still needed

- High-resolution machine, cleaning head, interface, nameplate, and alternate-angle photography
- Real horizontal operating footage and optimized poster image
- Three or four matched before/after cases with material, contaminant, time, and verified settings
- Real production-environment photography
- Final datasheet and verified standard/optional package imagery

Current source-manual imagery is low resolution and labeled accordingly in the UI.
# laser_machine_website
# laser_machine_website
# laser_machine_website
