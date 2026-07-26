export const policies = {
  privacy: { title: "Privacy Policy", status: "draft-required", body: "TODO: Have counsel approve how inquiry data, analytics, uploaded media, retention, and customer rights are handled." },
  terms: { title: "Terms and Conditions", status: "draft-required", body: "TODO: Add counsel-approved website and transaction terms before enabling online purchasing." },
  warranty: { title: "Warranty Policy", status: "confirmation-required", body: "TODO: Confirm coverage, exclusions, term, claim process, parts, labor, and shipping responsibility." },
  shipping: { title: "Shipping and Delivery", status: "confirmation-required", body: "TODO: Confirm shipping regions, freight terms, lead time language, site access, inspection, and delivery responsibilities." },
  returns: { title: "Cancellation and Returns", status: "confirmation-required", body: "TODO: Confirm deposit, cancellation, return eligibility, restocking, damage, and refund terms." },
  safety: { title: "Safety Information", status: "supplier-review-required", body: "Read the supplied manual before installation or operation. A site-specific risk assessment, controlled laser work area, trained operators, suitable PPE, ventilation or extraction, and fire controls may be required. TODO: Confirm laser class, approved eyewear specification, labels, standards, and regulatory documentation before publication." },
} as const;
