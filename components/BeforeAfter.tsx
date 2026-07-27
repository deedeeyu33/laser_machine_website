"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/content/site";

export default function BeforeAfter() {
  const [position, setPosition] = useState(52);
  return <div className="before-after">
    <div className="comparison-stage">
      <Image className="before-image" src={`${site.basePath}/media/mold-before-ai-v1.jpg`} alt="Illustrative mold surface before cleaning" fill sizes="(max-width: 900px) 100vw, 70vw" priority={false} />
      <div className="after-layer" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image src={`${site.basePath}/media/mold-after-ai-v1.jpg`} alt="Illustrative mold surface after cleaning" fill sizes="(max-width: 900px) 100vw, 70vw" />
      </div>
      <span className="compare-label before-label">BEFORE</span><span className="compare-label after-label">AFTER</span>
      <div className="compare-line" style={{ left: `${position}%` }}><span aria-hidden="true">↔</span></div>
      <input aria-label="Drag to compare the illustrative surface before and after cleaning" type="range" min="0" max="100" value={position} onChange={(event) => setPosition(Number(event.target.value))} />
    </div>
    <div className="comparison-caption"><strong>Drag to reveal the surface</strong><span>Interactive process visualization. Actual results depend on the material, contamination and parameters.</span></div>
  </div>;
}
