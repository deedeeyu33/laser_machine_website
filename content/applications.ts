import { site } from "./site";

export const applications = [
  {
    title: "Molds & Tooling",
    image: `${site.basePath}/media/application-mold-ai-v1.jpg`,
    alt: "AI-assisted application visualization of residue on industrial mold tooling",
    removes: "Deposits and qualified production residue",
    material: "Metal molds and tooling — application test required",
    value: "Non-contact cleaning may reduce repetitive manual scraping where the material and parameters are suitable.",
  },
  {
    title: "Rust, Oxides & Metal Surfaces",
    image: `${site.basePath}/media/application-metal-ai-v1.jpg`,
    alt: "AI-assisted application visualization of oxidation on a steel shaft",
    removes: "Surface rust and oxides",
    material: "Compatible metal surfaces — application test required",
    value: "Selective cleaning can target surface contamination while limiting unnecessary contact with the workpiece.",
  },
  {
    title: "Coatings, Oil & Production Residue",
    image: `${site.basePath}/media/application-coated-ai-v1.jpg`,
    alt: "AI-assisted application visualization of coating and oily residue on an industrial component",
    removes: "Paint, qualified coatings, oil, and deposits",
    material: "Compatible metal substrates — application test required",
    value: "A controlled process may reduce dependence on abrasives or chemicals for suitable applications.",
  },
];
