import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.canonicalUrl),
  title: `Industrial Laser Cleaning System for Molds, Tools and Metal Surfaces | ${site.brand}`,
  description: "Reduce manual cleaning, recurring consumables and production disruption with an industrial laser cleaning system for qualified mold, tool and metal-surface applications. Request an application review.",
  alternates: { canonical: "/" },
  openGraph: { title: `Industrial Laser Cleaning System | ${site.brand}`, description: "See the system, review the application, and request an industrial laser cleaning evaluation.", type: "website", url: site.canonicalUrl, images: [{ url: `${site.canonicalUrl}/opengraph-image.png`, width: 1200, height: 630, alt: "PolyBonda industrial laser cleaning system" }] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
