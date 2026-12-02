"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/content";

// Slim, dismissible notice above the header. Not a popup, so it never covers content.
export default function AnnouncementBar() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("hide-announce") === "1") setOpen(false);
    } catch {
      /* storage blocked: keep the bar */
    }
  }, []);

  if (!open) return null;
  return (
    <div className="announce" role="region" aria-label="Notice">
      <div className="container announce-inner">
        <p>
          <span className="announce-dot" aria-hidden="true" />
          Istikhara guidance with {site.scholar} in Urdu and English.{" "}
          <a href={site.whatsappHref}>WhatsApp PK</a> · <a href={site.whatsappUkHref}>WhatsApp UK</a>
        </p>
        <button
          type="button"
          aria-label="Dismiss notice"
          onClick={() => {
            setOpen(false);
            try { sessionStorage.setItem("hide-announce", "1"); } catch { /* ignore */ }
          }}
        >
          ×
        </button>
      </div>
    </div>
  );
}
