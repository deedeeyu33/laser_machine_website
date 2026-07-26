"use client";

import { useMemo, useState } from "react";

const defaults = {
  cleaningsPerMonth: 12, workersPerCleaning: 3, hoursPerWorker: 4,
  loadedLaborRate: 40, consumablesPerCleaning: 95, cleanupCostPerCleaning: 40,
  laserWorkers: 1, laserCleaningHours: 1.5, laserOperatingAllowance: 12, machinePrice: "",
};
type Values = typeof defaults;
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function Calculator() {
  const [values, setValues] = useState<Values>(defaults);
  const [shared, setShared] = useState(false);
  const set = (key: keyof Values, value: number | string) => setValues((current) => ({ ...current, [key]: value }));
  const result = useMemo(() => {
    const v = Object.fromEntries(Object.entries(values).map(([k, val]) => [k, Number(val) || 0])) as Record<keyof Values, number>;
    const current = v.cleaningsPerMonth * 12 * (v.workersPerCleaning * v.hoursPerWorker * v.loadedLaborRate + v.consumablesPerCleaning + v.cleanupCostPerCleaning);
    const laser = v.cleaningsPerMonth * 12 * (v.laserWorkers * v.laserCleaningHours * v.loadedLaborRate + v.laserOperatingAllowance);
    const savings = Math.max(current - laser, 0);
    return { current, laser, savings, payback: v.machinePrice > 0 && savings > 0 ? v.machinePrice / savings * 12 : null };
  }, [values]);

  const stepper = (key: "workersPerCleaning" | "hoursPerWorker" | "cleaningsPerMonth" | "loadedLaborRate", label: string, unit: string, icon: string, step = 1) => {
    const value = Number(values[key]);
    return <div className="calc-stepper">
      <div className="stepper-heading"><span className="stepper-icon" aria-hidden="true">{icon}</span><span>{label}</span></div>
      <div className="stepper-control"><button type="button" aria-label={`Decrease ${label}`} onClick={() => set(key, Math.max(0, value - step))}>−</button><output>{value}</output><button type="button" aria-label={`Increase ${label}`} onClick={() => set(key, value + step)}>+</button></div>
      <span className="stepper-unit">{unit}</span>
    </div>;
  };
  const numberField = (key: keyof Values, label: string, prefix = "$") => <label>{label}<span className="money-input"><b>{prefix}</b><input type="number" min="0" step="1" value={values[key]} onChange={(e) => set(key, e.target.value === "" ? "" : Number(e.target.value))} /></span></label>;
  const sendToForm = () => {
    window.dispatchEvent(new CustomEvent("calculator:share", { detail: { values, result } }));
    setShared(true); document.querySelector("#quote")?.scrollIntoView({ behavior: "smooth" });
  };

  return <div className="calculator-shell">
    <div className="calculator-console">
      <div className="console-topline"><span>YOUR CURRENT PROCESS</span><span>Start with four numbers. Everything else is optional.</span></div>
      <p className="calculator-question">How much labor goes into one month of cleaning?</p>
      <div className="stepper-grid">
        {stepper("workersPerCleaning", "Crew", "people / cleaning", "●●")}
        {stepper("hoursPerWorker", "Time", "hours / person", "◷")}
        {stepper("cleaningsPerMonth", "Frequency", "cleanings / month", "↻")}
        {stepper("loadedLaborRate", "Labor rate", "dollars / hour", "$", 5)}
      </div>
      <div className="plain-equation"><span>{values.cleaningsPerMonth} cleanings</span><i>×</i><span>{values.workersPerCleaning} people</span><i>×</i><span>{values.hoursPerWorker} hours</span><i>×</i><span>${values.loadedLaborRate}/hr</span><b>= {money.format(Number(values.cleaningsPerMonth) * Number(values.workersPerCleaning) * Number(values.hoursPerWorker) * Number(values.loadedLaborRate) * 12)} annual labor</b></div>
      <details className="advanced-assumptions"><summary>Fine-tune laser-process assumptions</summary><div>
        {numberField("consumablesPerCleaning", "Consumables / cleaning")}
        {numberField("cleanupCostPerCleaning", "Cleanup / disposal")}
        {numberField("laserWorkers", "Laser operators", "#")}
        {numberField("laserCleaningHours", "Laser hours / cleaning", "h")}
        {numberField("laserOperatingAllowance", "Operating allowance")}
        {numberField("machinePrice", "Machine price (optional)")}
      </div></details>
    </div>
    <aside className="calculator-results" aria-live="polite">
      <p className="data-label">ILLUSTRATIVE OPPORTUNITY</p>
      <span className="result-caption">Potential annual savings</span>
      <strong className="hero-result">{money.format(result.savings)}</strong>
      <div className="result-comparison"><span>Current process <b>{money.format(result.current)}</b></span><span>Laser estimate <b>{money.format(result.laser)}</b></span></div>
      {result.payback !== null && <p className="payback">Indicative payback <strong>{result.payback.toFixed(1)} months</strong></p>}
      <p className="disclaimer">Illustrative estimate only. Actual results vary. Downtime savings are not included.</p>
      <details className="estimate-explainer"><summary>How is the laser estimate calculated?</summary><p>Monthly cleanings × 12 × (laser operators × laser hours × your labor rate + operating allowance). The default assumes one operator, 1.5 hours per cleaning, and $12 per cleaning for operating and routine-maintenance allowance. Edit these under “Fine-tune” if your process differs.</p></details>
      <button className="button primary" onClick={sendToForm}>Send Me This Estimate</button>
      {shared && <p className="transfer-status" role="status">Estimate attached. Just add your email below.</p>}
    </aside>
  </div>;
}
