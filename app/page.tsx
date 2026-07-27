import Image from "next/image";
import Script from "next/script";
import Nav from "@/components/Nav";
import Calculator from "@/components/Calculator";
import InquiryForm from "@/components/InquiryForm";
import BeforeAfter from "@/components/BeforeAfter";
import { applications } from "@/content/applications";
import { faq } from "@/content/faq";
import { product } from "@/content/product";
import { results } from "@/content/results";
import { site } from "@/content/site";

const comparison = [
  ["Mechanical abrasion", "No", "Yes", "Yes", "No"],
  ["Recurring consumables", "Low; optics require care", "Discs, brushes, blades", "Abrasive media", "Cleaning chemistry"],
  ["Selective cleaning", "High with qualified parameters", "Operator-dependent", "Limited by masking / process", "Varies by chemistry"],
  ["Secondary cleanup", "Fumes / particles require control", "Debris and spent tooling", "Spent media and dust", "Rinsing / waste handling may apply"],
  ["Process consistency", "Parameter-controlled", "Operator-dependent", "Equipment and operator-dependent", "Concentration and dwell-dependent"],
  ["Complex geometry", "Line-of-sight limits apply", "Access may be difficult", "Can reach some complex areas", "Can wet complex surfaces"],
];
const comparisonProcesses = ["Laser cleaning", "Grinding / scraping", "Abrasive blasting", "Chemical cleaning"];

export default function Home() {
  const productSchema = { "@context": "https://schema.org", "@type": "Product", name: product.name, brand: { "@type": "Brand", name: site.brand }, description: product.positioning };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return <>
    <Script id="product-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
    <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <Nav />
    <main id="top">
      <section className="hero dark-section">
        <div className="hero-copy">
          <p className="eyebrow">INDUSTRIAL LASER CLEANING</p>
          <h1>Stop Letting Cleaning Slow Production.</h1>
          <p className="hero-value">Clean faster. Protect your tools. Keep production moving.</p>
          <p className="hero-description">Remove rust, coatings, oil and production residue from qualified molds, tools and metal surfaces with precise, non-contact laser cleaning.</p>
          <div className="actions"><a className="button primary" href="#results">Watch It Work</a><a className="button secondary" href="#quote">Request a Quote</a><a className="text-link" href="#specifications">View Specifications</a></div>
        </div>
        <div className="hero-machine">
          <div className="inspection-label"><span>SYSTEM VIEW</span><span>300 W</span></div>
          <Image src={`${site.basePath}/media/hero-machine-ai-v1.jpg`} alt="Concept visualization of the PolyBonda laser cleaning system based on current source imagery" width={1586} height={992} priority sizes="(max-width: 820px) 100vw, 50vw" />
        </div>
      </section>

      <section id="results" className="section results-section">
        <div className="section-heading"><p className="section-kicker">REAL RESULTS</p><h2>See the Difference in Seconds.</h2><p>Verified, paired cleaning footage is the most important proof. The current files do not contain publishable before-and-after cases, so these slots remain transparent until real media and process notes are supplied.</p></div>
        {results.length === 0 ? <BeforeAfter /> : null}
        <div className="proof-note"><strong>Have an application to evaluate?</strong><span>Send a part description and video link. We will review the material, contamination, geometry, and current process.</span><a href="#quote">Request an Application Review →</a></div>
      </section>

      <section className="section value-section">
        <div className="value-intro"><p className="section-kicker">OPERATIONAL VALUE</p><h2>Change the work around cleaning—not just the tool.</h2></div>
        <div className="value-pillars">
          <article><span>01</span><h3>Less Manual Cleaning</h3><p>Reduce repetitive scraping, grinding, brushing and wiping where the application is suitable.</p></article>
          <article><span>02</span><h3>Fewer Recurring Consumables</h3><p>Reduce dependence on abrasive media, grinding discs and chemical cleaning supplies where applicable.</p></article>
          <article><span>03</span><h3>Less Disruption to Production</h3><p>Shorten or simplify cleaning work and help return equipment or tooling to production sooner.</p></article>
        </div>
        <div className="comparison-wrap desktop-comparison" tabIndex={0} aria-label="Cleaning process comparison table"><table><caption>Process comparison</caption><thead><tr><th>Dimension</th><th>Laser cleaning</th><th>Grinding / scraping</th><th>Abrasive blasting</th><th>Chemical cleaning</th></tr></thead><tbody>{comparison.map((row) => <tr key={row[0]}>{row.map((cell, i) => i === 0 ? <th scope="row" key={`${row[0]}-${i}`}>{cell}</th> : <td key={`${row[0]}-${i}`}>{cell}</td>)}</tr>)}</tbody></table></div>
        <div className="mobile-comparison mobile-only" aria-label="Cleaning process comparison">
          <div className="mobile-swipe-heading"><strong>Process comparison</strong><span>Swipe to compare →</span></div>
          <div className="process-card-track">{comparisonProcesses.map((process, processIndex) => <article className={processIndex === 0 ? "process-card featured" : "process-card"} key={process}>
            <span className="process-number">0{processIndex + 1}</span><h3>{process}</h3>
            <dl>{comparison.map((row) => <div key={row[0]}><dt>{row[0]}</dt><dd>{row[processIndex + 1]}</dd></div>)}</dl>
          </article>)}</div>
        </div>
        <p className="qualification">Results depend on the base material, contaminant, geometry and correctly configured laser parameters. Application review is recommended before purchase.</p>
      </section>

      <section id="system" className="section system-section dark-section">
        <div className="section-heading light"><p className="section-kicker">THE SYSTEM</p><h2>The Industrial Laser Cleaning System</h2><p>{product.positioning}</p></div>
        <div className="system-layout">
          <div className="system-gallery"><div className="main-image ai-media"><Image src={product.images[0].src} alt={product.images[0].alt} fill sizes="(max-width: 820px) 90vw, 45vw" /></div><div className="detail-images">{product.images.slice(1).map((image) => <div className="detail-image ai-media" key={image.src}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 820px) 45vw, 22vw" loading="lazy" /></div>)}</div></div>
          <div id="specifications" className="system-data"><p className="data-label">CURRENT VERIFIED DATA</p><h3>{product.name}</h3><p className="pending-model">Exact model designation pending supplier confirmation</p><dl className="spec-list">{product.specs.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}<small>{spec.note}</small></dd></div>)}</dl><div className="actions"><a className="button primary" href="#quote">Request Pricing</a><a className="button secondary" href={`${site.basePath}/downloads/polybonda-laser-cleaning-brochure.pdf`} download>Download Brochure</a></div></div>
        </div>
        <div className="package-grid desktop-package"><div><h3>Main applications</h3><ul>{product.applications.map((item) => <li key={item}>{item}</li>)}</ul></div><div><h3>Standard package</h3><ul>{product.included.map((item) => <li key={item}>{item}</li>)}</ul></div><div><h3>Optional accessories</h3><p>Accessory list requires supplier confirmation and is intentionally not displayed as fact.</p></div></div>
        <div className="mobile-package mobile-only">
          <details><summary>Main applications <span>{product.applications.length}</span></summary><ul>{product.applications.map((item) => <li key={item}>{item}</li>)}</ul></details>
          <details><summary>Standard package <span>{product.included.length}</span></summary><ul>{product.included.map((item) => <li key={item}>{item}</li>)}</ul></details>
          <details><summary>Optional accessories <span>Pending</span></summary><p>Accessory list requires supplier confirmation and is intentionally not displayed as fact.</p></details>
        </div>
      </section>

      <section id="applications" className="section applications-section"><div className="section-heading"><p className="section-kicker">APPLICATION FIT</p><h2>Start with the surface in front of you.</h2><p>Laser cleaning is an application-specific process. These groups reflect potential uses supported by current documentation; suitability still requires testing.</p></div>
        <div className="application-list">{applications.map((app, i) => <article key={app.title} className={i % 2 ? "reverse" : ""}><div className="application-media ai-media"><Image src={app.image} alt={app.alt} fill sizes="(max-width: 820px) 100vw, 48vw" /></div><div className="application-copy"><h3>{app.title}</h3><dl><div><dt>What may be removed</dt><dd>{app.removes}</dd></div><div><dt>Typical base</dt><dd>{app.material}</dd></div><div><dt>Why it may help</dt><dd>{app.value}</dd></div></dl><p className="concept-note">AI-assisted application visualization—not verified customer evidence.</p><a href="#quote">Request an application review →</a></div></article>)}</div>
      </section>

      <section id="savings" className="section savings-section"><div className="section-heading"><p className="section-kicker">COST MODEL</p><h2>What Is Your Current Cleaning Process Really Costing You?</h2><p>Edit every input to compare annual direct labor, consumables, and cleanup costs. This model does not include downtime savings.</p></div><Calculator /></section>

      <section className="section production-proof dark-section"><div><p className="section-kicker">FIRSTHAND OPERATION</p><h2>Built Around the Work, Not the Hype.</h2><p>We use and evaluate this system in our own manufacturing operation. That firsthand experience informs the practical guidance we provide on applications, operation and routine maintenance.</p><p className="proof-caveat">The adjacent image is an illustrative process visualization—not customer evidence. Real factory photography and verified process data will replace it.</p></div><figure className="production-frame"><Image src={`${site.basePath}/media/laser-cleaning-process-ai-v1.jpg`} alt="Illustrative visualization of a handheld laser cleaning process on industrial tooling" fill sizes="(max-width: 820px) 100vw, 50vw" /></figure></section>

      <section id="support" className="section support-section"><div className="section-heading"><p className="section-kicker">SUPPORT & REQUIREMENTS</p><h2>Know what the process requires before it arrives.</h2></div><div className="support-layout"><div className="support-list"><h3>Support scope</h3><p>Application review is available through the inquiry process. Operator training, warranty support, and technical or parts support remain hidden as service promises until their scope is confirmed.</p><a href="#quote">Request an Application Review →</a></div><div className="before-operate"><h3>Before You Operate</h3><ul><li>Confirm grounded electrical supply against the delivered nameplate.</li><li>Establish a controlled laser work area and restrict access.</li><li>Select suitable laser eyewear and PPE through a competent risk assessment.</li><li>Evaluate fumes, particles, ventilation, and local extraction for the material.</li><li>Train operators in controls, hazards, emergency stop, and fire response.</li><li>Protect the fiber cable and inspect optical and safety components routinely.</li></ul><p><strong>Laser class:</strong> Publication value withheld pending supplier confirmation.</p></div></div></section>

      <section className="section faq-section"><div className="section-heading"><p className="section-kicker">BUYER QUESTIONS</p><h2>Questions to resolve before purchase.</h2></div><div className="faq-list">{faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>

      <section id="quote" className="section inquiry-section dark-section"><div className="quote-intro"><p className="section-kicker">APPLICATION REVIEW</p><h2>Show Us What You Need to Clean.</h2><p>Send us a few details about your material, contamination and current cleaning process. We’ll review the application and follow up by email.</p><p className="privacy-cue">Your application details are used for this review. Share sensitive files through a link you control and can revoke.</p></div><InquiryForm /></section>
    </main>
    <footer><div><span className="brand"><span className="brand-mark" />POLYBONDA</span><p>Start with the material, contamination, and process. We’ll help identify the next qualification step.</p></div><nav aria-label="Legal"><a href={`${site.basePath}/privacy/`}>Privacy</a><a href={`${site.basePath}/terms/`}>Terms</a><a href={`${site.basePath}/warranty/`}>Warranty</a><a href={`${site.basePath}/shipping/`}>Shipping</a><a href={`${site.basePath}/returns/`}>Returns</a><a href={`${site.basePath}/safety/`}>Safety</a></nav><p>Purchasing remains disabled until commercial policies and product details are confirmed.</p></footer>
  </>;
}
