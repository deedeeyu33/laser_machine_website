export type Spec = { label: string; value: string; note?: string };
import { site } from "./site";

export const product = {
  name: "300 W Laser Cleaning System",
  model: null as string | null, // TODO: Supplier confirmation required.
  positioning:
    "A mobile industrial system for qualified surface-cleaning applications, presented with the operating limits and site requirements buyers need to evaluate fit.",
  images: [
    { src: `${site.basePath}/media/system-machine-ai-v1.jpg`, alt: "Alternate-angle concept visualization of the laser cleaning system based on source imagery" },
    { src: `${site.basePath}/media/cleaning-head.jpg`, alt: "Laser cleaning head shown in the source manual" },
    { src: `${site.basePath}/media/control-interface.jpg`, alt: "Machine control interface shown in the source manual" },
  ],
  specs: [
    { label: "Nominal laser power", value: "300 W", note: "Supplier confirmation pending" },
    { label: "Central wavelength", value: "1064 nm", note: "Transcribed from source manual" },
    { label: "Cabinet dimensions", value: "850 × 500 × 1000 mm", note: "L × W × H; source-manual value" },
    { label: "Net weight", value: "84 kg", note: "Source-manual value" },
    { label: "Power supply", value: "AC 220 V ±10%, 50/60 Hz", note: "Only listed configuration; confirm before ordering" },
    { label: "Maximum power consumption", value: "≤2500 W", note: "Source wording; supplier confirmation pending" },
  ] satisfies Spec[],
  applications: ["Rust and surface oxides", "Paint and qualified coatings", "Deposits and production residue"],
  included: [
    "Laser cleaning machine — 1 set",
    "Power cable — 1",
    "Protective eyewear — 1 pair (suitability must be confirmed)",
    "Lens-cleaning tissue — 1 box",
    "Dispensing bottle — 1",
    "Switch keys — 2",
    "Manual and supplied inspection documents",
  ],
  optionalAccessories: [] as string[], // TODO: Confirm optional accessories.
  datasheetUrl: null as string | null, // TODO: Add final datasheet. Brochure remains available separately.
  warranty: null as string | null, // TODO: Confirm warranty.
  leadTime: null as string | null, // TODO: Confirm lead time.
  price: null as number | null, // TODO: Confirm price.
};
