"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/lib/content";

const STORAGE_KEY = "hide-announce";
const EVENT_NAME = "istikhara-announce-hide";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT_NAME, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT_NAME, callback);
  };
}

function getSnapshot(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) !== "1";
  } catch {
    return true;
  }
}

function getServerSnapshot(): boolean {
  return true;
}

// Slim, dismissible notice above the header. Not a popup, so it never covers content.
export default function AnnouncementBar() {
  const open = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!open) return null;
  return (
    <div className="announce" role="region" aria-label="Notice" data-nosnippet>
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
            try {
              sessionStorage.setItem(STORAGE_KEY, "1");
            } catch {
              /* ignore */
            }
            document.documentElement.classList.add("hide-announce");
            window.dispatchEvent(new Event(EVENT_NAME));
          }}
        >
          ×
        </button>
      </div>
    </div>
  );
}
