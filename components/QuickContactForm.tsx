"use client";

import { useState } from "react";

// No server needed: the form builds a WhatsApp message and opens it. Nothing is stored by this site.
export default function QuickContactForm({ pkNumber, ukNumber }: { pkNumber: string; ukNumber: string }) {
  const [sent, setSent] = useState(false);

  function sendTo(e: React.FormEvent<HTMLFormElement>, number: string) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const country = String(f.get("country") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    const text = `Assalamu alaikum, my name is ${name}${country ? ` (${country})` : ""}. ${message}`;
    // For GTM. Never add the name, country or message here.
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: "contact_form_submit", contact_office: number === ukNumber ? "uk" : "pk" });
    }
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const number = submitter?.dataset.number === "uk" ? ukNumber : pkNumber;
    sendTo(e, number);
  }

  return (
    <form className="qc-form" onSubmit={onSubmit}>
      <div className="qc-row">
        <label>
          <span>Name</span>
          <input name="name" type="text" required autoComplete="given-name" />
        </label>
        <label>
          <span>Country</span>
          <input name="country" type="text" autoComplete="country-name" />
        </label>
      </div>
      <label>
        <span>Your message</span>
        <textarea name="message" rows={3} required placeholder="Tell us briefly what you need guidance on" />
      </label>
      <div className="cta-row">
        <button type="submit" data-number="pk" className="btn btn-wa">WhatsApp PK</button>
        <button type="submit" data-number="uk" className="btn btn-gold">WhatsApp UK</button>
      </div>
      <p className="qc-note">
        {sent
          ? "WhatsApp should have opened with your message. Press send there to finish."
          : "This opens WhatsApp with your message ready to send. We do not store what you type here."}
      </p>
    </form>
  );
}
