"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

export default function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const calculator = useRef("");
  useEffect(() => { const handler = (event: Event) => { calculator.current = JSON.stringify((event as CustomEvent).detail); }; window.addEventListener("calculator:share", handler); return () => window.removeEventListener("calculator:share", handler); }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus("sending"); setMessage(""); setFieldErrors({});
    const form = event.currentTarget; const data = Object.fromEntries(new FormData(form)); data.calculator = calculator.current;
    const endpoint = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT;
    if (!endpoint) {
      setStatus("error");
      setMessage("The inquiry service is not configured yet. Please save your entries and contact PolyBonda once a public email is published.");
      return;
    }
    try {
      const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) { if (body.fields) { setFieldErrors(body.fields); const first = Object.keys(body.fields)[0]; setTimeout(() => form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(), 0); } throw new Error(body.error || "We could not send your inquiry."); }
      setStatus("success"); setMessage("Your request was submitted successfully."); form.reset();
    } catch (error) { setStatus("error"); setMessage(error instanceof Error ? error.message : "We could not send your inquiry. Your entries are still here—please try again."); }
  }
  const error = (name: string) => fieldErrors[name] && <small id={`error-${name}`} className="field-error">{fieldErrors[name][0]}</small>;
  return <form className="inquiry-form" onSubmit={submit}>
    <div className="fast-form-heading"><span>3 fields · about 30 seconds</span><strong>Have a question, an idea, or something you need cleaned? Send it to us here.</strong><p>You do not need to have all the technical details ready. Start the conversation—we can work through the rest together.</p></div>
    <div className="form-grid primary-fields">
      <label>Name<input name="name" autoComplete="name" required placeholder="Your name" aria-describedby={fieldErrors.name ? "error-name" : undefined} />{error("name")}</label>
      <label>Work email<input name="email" type="email" autoComplete="email" required placeholder="you@company.com" aria-describedby={fieldErrors.email ? "error-email" : undefined} />{error("email")}</label>
      <label className="wide application-field">What would you like to ask or clean?<input name="application" required placeholder="A quick question, an idea, or e.g. residue on an aluminum mold" aria-describedby={fieldErrors.application ? "error-application" : undefined} />{error("application")}</label>
    </div>
    <details className="optional-details"><summary>Add optional details or a photo/video link</summary><div className="form-grid">
      <label>Company<input name="company" autoComplete="organization" /></label><label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
      <label>Base material<input name="baseMaterial" /></label><label>Current cleaning method<input name="currentMethod" /></label>
      <label className="wide">Shared-file link<input name="mediaLink" type="url" placeholder="https://…" /></label>
      <label className="wide">Anything else?<textarea name="message" rows={3} placeholder="Part geometry, frequency, desired outcome…" /></label>
    </div></details>
    <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <label className="consent"><input name="consent" type="checkbox" value="true" required /><span>I agree to be contacted about this request. <a href={`${site.basePath}/privacy/`}>Privacy details</a>.</span></label>
    <button className="button primary inquiry-submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Show Us Your Application →"}</button>
    {message && <p className={`form-status ${status}`} role="status">{message}</p>}
  </form>;
}
