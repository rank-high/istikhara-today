"use client";

import { useState } from "react";
import { site } from "@/lib/content";

const TOPICS = [
  "Online Istikhara (General Decision)",
  "Marriage / Rishta Proposal",
  "Love Marriage (Pasand ki Shadi)",
  "Business, Job or Career",
  "Study Abroad or Relocation",
  "Husband-Wife / Marriage Guidance",
  "Family Disputes & Reconciliation",
  "Quran, Dua & Rohani Guidance",
  "Other Permissible Matter",
];

type Props = {
  defaultTopic?: string;
  compact?: boolean;
};

export default function IstikharaForm({ defaultTopic, compact = false }: Props) {
  const [waUrl, setWaUrl] = useState<string | null>(null);
  const [officeLabel, setOfficeLabel] = useState<string>("Pakistan");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const isUk = submitter?.dataset.office === "uk";
    const targetNumber = isUk ? site.phoneUkRaw : site.phoneRaw;
    const office = isUk ? "UK (+44 7865 735327)" : "Pakistan (+92 302 9290111)";

    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const motherName = String(f.get("motherName") ?? "").trim();
    const location = String(f.get("location") ?? "").trim();
    const topic = String(f.get("topic") ?? TOPICS[0]).trim();
    const language = String(f.get("language") ?? "English").trim();
    const details = String(f.get("details") ?? "").trim();

    const lines = [
      `Assalamu alaikum ${site.scholar},`,
      "",
      "*Online Istikhara Request*",
      `Name: ${name}`,
      ...(motherName ? [`Mother's Name: ${motherName}`] : []),
      ...(location ? [`City / Country: ${location}`] : []),
      `Topic: ${topic}`,
      `Preferred Language: ${language}`,
      "",
      "Details:",
      details,
    ];

    const url = `https://wa.me/${targetNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    setWaUrl(url);
    setOfficeLabel(office);

    if (typeof window !== "undefined" && Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: "istikhara_form_submit",
        istikhara_topic: topic,
        istikhara_office: isUk ? "uk" : "pk",
      });
    }

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form className={`ist-form${compact ? " ist-form-compact" : ""}`} onSubmit={handleSubmit}>
      <div className="ist-grid">
        <label className="ist-field">
          <span>Your Full Name *</span>
          <input name="name" type="text" required autoComplete="name" placeholder="e.g. Ayesha Khan" />
        </label>
        <label className="ist-field">
          <span>Mother&apos;s Name <small>(optional)</small></span>
          <input name="motherName" type="text" placeholder="Optional" />
        </label>
        <label className="ist-field">
          <span>City &amp; Country</span>
          <input name="location" type="text" autoComplete="country-name" placeholder="e.g. Manchester, UK or Lahore, PK" />
        </label>
        <label className="ist-field">
          <span>Istikhara Topic *</span>
          <select name="topic" defaultValue={defaultTopic && TOPICS.includes(defaultTopic) ? defaultTopic : TOPICS[0]}>
            {TOPICS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="ist-field ist-field-full">
          <span>Preferred Language</span>
          <select name="language" defaultValue="English">
            <option value="English">English</option>
            <option value="Urdu">Urdu (اردو)</option>
            <option value="Roman Urdu">Roman Urdu</option>
          </select>
        </label>
        <label className="ist-field ist-field-full">
          <span>Brief Details of Your Matter *</span>
          <textarea
            name="details"
            rows={4}
            required
            placeholder="Share your question or the decision you are weighing (e.g. marriage proposal, job offer, family matter)."
          />
        </label>
      </div>

      <div className="cta-row ist-actions">
        <button type="submit" data-office="pk" className="btn btn-wa">
          Submit via WhatsApp (PK)
        </button>
        <button type="submit" data-office="uk" className="btn btn-gold">
          Submit via WhatsApp (UK)
        </button>
      </div>

      {waUrl ? (
        <p className="ist-status" role="status" aria-live="polite">
          WhatsApp opened for <strong>{officeLabel}</strong> with your request pre-filled — press <strong>Send</strong> in
          WhatsApp to complete submission.{" "}
          <a href={waUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp again</a>.
        </p>
      ) : (
        <p className="ist-note">
          Nothing you type here is stored on this website. Submitting opens WhatsApp directly with your message ready to
          send. Religious guidance only, with no guaranteed outcome.
        </p>
      )}
    </form>
  );
}
