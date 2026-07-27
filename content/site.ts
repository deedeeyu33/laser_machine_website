export const site = {
  brand: "PolyBonda",
  basePath: "/laser_machine_website",
  legalName: null as string | null, // TODO: Confirm legal business name.
  canonicalUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://deedeeyu33.github.io/laser_machine_website",
  contactEmail: null as string | null, // TODO: Confirm public contact email.
  purchaseEnabled: false,
  nav: [
    ["Results", "#results"],
    ["Applications", "#applications"],
    ["The System", "#system"],
    ["Cost Savings", "#savings"],
    ["Support", "#support"],
  ] as const,
  missingBusinessInputs: [
    "Legal company name and public contact details",
    "Exact product model and verified specification sheet",
    "Price, warranty, lead time, shipping regions, and commercial policies",
    "Certifications, laser safety class, and compliance documentation",
    "High-resolution product media, real cleaning video, and verified case data",
    "Final datasheet and payment configuration",
  ],
};
