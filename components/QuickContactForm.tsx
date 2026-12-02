"use client";

import { useState } from "react";

// No server needed: the form builds a WhatsApp message and opens it. Nothing is stored by this site.
export default function QuickContactForm({ number }: { number: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const country = String(f.get("country") ?? "").trim();
    const message = String(f.get("message") ?? "").trim();
    const text = `Assalamu alaikum, my name is ${name}${country ? ` (${country})` : ""}. ${message}`;
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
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
      <button type="submit" className="btn btn-wa">Send on WhatsApp</button>
      <p className="qc-note">
        {sent
          ? "WhatsApp should have opened with your message. Press send there to finish."
          : "This opens WhatsApp with your message ready to send. We do not store what you type here."}
      </p>
    </form>
  );
}
