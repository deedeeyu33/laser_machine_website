# PolyBonda industrial laser cleaning website

Responsive Next.js website for a single 300 W laser cleaning system. Product truth is centralized under `content/`; unverified business information is explicitly withheld or marked with TODO comments.

## Run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Then open `http://localhost:3000/laser_machine_website/`. Run `npm run typecheck`, `npm test`, and `npm run build` before deployment. The production build is a static export written to `out/`.

## GitHub Pages

Pushes to `main` deploy automatically through `.github/workflows/deploy.yml`. In the GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.

The public URL is:

```text
https://deedeeyu33.github.io/laser_machine_website/
```

The configured `basePath` and `assetPrefix` are `/laser_machine_website`.

## Inquiry form

GitHub Pages cannot run Next.js API Routes. Configure an external form handler such as Formspree, Basin, or a separate serverless function through the repository variable `NEXT_PUBLIC_INQUIRY_ENDPOINT`:

1. Open **Settings → Secrets and variables → Actions → Variables**.
2. Create `NEXT_PUBLIC_INQUIRY_ENDPOINT`.
3. Set its value to the HTTPS endpoint that accepts the form JSON.
4. Re-run the Pages workflow.

Without this variable, the site remains deployable and the form shows a clear configuration message without discarding the visitor's entries.

## Purchasing

Online purchasing is intentionally unavailable in the static GitHub Pages build. Stripe Checkout requires a secure server-side endpoint and must not be implemented with secret keys in browser code. Before restoring purchasing on a server-capable host, confirm price, model, voltage, package contents, lead time, shipping, cancellations, returns, warranty, and counsel-approved policies.

## Media still needed

- High-resolution machine, cleaning head, interface, nameplate, and alternate-angle photography
- Real horizontal operating footage and optimized poster image
- Three or four matched before/after cases with material, contaminant, time, and verified settings
- Real production-environment photography
- Final datasheet and verified standard/optional package imagery

Current source-manual imagery is low resolution and labeled accordingly in the UI.
