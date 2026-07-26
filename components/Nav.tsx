"use client";
import { useState } from "react";
import { site } from "@/content/site";

export default function Nav() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="nav-wrap">
    <a className="brand" href="#top" aria-label="PolyBonda home"><span className="brand-mark" />POLYBONDA</a>
    <button className="menu-button" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>Menu</button>
    <nav id="nav-links" className={open ? "open" : ""} aria-label="Primary navigation">
      {site.nav.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-quote" href="#quote" onClick={() => setOpen(false)}>Request a Quote</a>
    </nav>
  </div></header>;
}
