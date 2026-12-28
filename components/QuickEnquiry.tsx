"use client";

import { useState } from "react";
import { contact } from "@/lib/data";

/** One-screen enquiry: name, phone and what you need. `source` records which page the lead came from. */
export default function QuickEnquiry({ source, need, heading = "Get a free 30-minute review" }: { source: string; need: string; heading?: string }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const wa = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hi, I'm looking for help with: ${need}. (from ${source})`)}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) return setError("Enter your name");
    if (!/^\+?[0-9\s-]{10,15}$/.test(phone.trim())) return setError("Enter a valid phone number");
    setError("");
    setState("sending");
    const message = [`Looking for: ${need}`, details.trim() && `Details: ${details.trim()}`, `Source: ${source}`].filter(Boolean).join("\n");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, phone, message }) });
      if (!res.ok) throw new Error();
      setState("done");
    } catch {
      setError("We could not send that. Please use WhatsApp below.");
      setState("idle");
    }
  }

  return (
    <section className="section" id="enquire">
      <div className="container">
        <div className="qe">
          <div>
            <h2>{heading}</h2>
            <p>Tell us what you need. We look at your website or process and tell you what we would do first. A real person calls back within one business day.</p>
            <p className="qe-alt"><a href={wa} target="_blank" rel="noopener">WhatsApp us</a> or call <a href={`tel:${contact.phoneHref}`}>{contact.phone}</a></p>
          </div>
          {state === "done" ? (
            <p className="qe-done" role="status">Thanks, {name.trim().split(" ")[0]}. We will call you on {phone.trim()}.</p>
          ) : (
            <form onSubmit={submit} noValidate>
              <label>Your name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
              <label>Phone number<input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" autoComplete="tel" /></label>
              <label>What do you need? (optional)<textarea value={details} onChange={(e) => setDetails(e.target.value)} rows={3} /></label>
              {error && <p className="err-text" role="alert">{error}</p>}
              <button className="btn btn-red" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Request a call"}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
