"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const STORAGE_KEY = "cookie-consent-v1";
const CONSENT_EVENT = "istikhara-cookie-consent";

type ConsentState = "accepted" | "essential" | null | "ssr";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getSnapshot(): ConsentState {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === "accepted" || val === "essential") return val;
    return null;
  } catch {
    return null;
  }
}

function getServerSnapshot(): ConsentState {
  return "ssr";
}

function updateGtagConsent(choice: "accepted" | "essential") {
  const status = choice === "accepted" ? "granted" : "denied";
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: status,
      ad_storage: status,
      ad_user_data: status,
      ad_personalization: status,
    });
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: "cookie_consent_update",
      cookie_consent: choice,
    });
  }
}

export default function CookieBanner() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (consent !== null) return null;

  const choose = (choice: "accepted" | "essential") => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      /* storage blocked */
    }
    updateGtagConsent(choice);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  return (
    <aside className="cookie-banner" role="dialog" aria-label="Cookie consent" aria-live="polite" data-nosnippet>
      <p className="cookie-title">Cookies &amp; privacy</p>
      <p className="cookie-text">
        We use essential cookies to keep this site working, plus optional analytics cookies to understand which guides
        help visitors most. Read our <Link href="/privacy/">Privacy Policy</Link>.
      </p>
      <div className="cookie-actions">
        <button type="button" className="btn btn-gold cookie-btn" onClick={() => choose("accepted")}>
          Accept all
        </button>
        <button type="button" className="btn btn-outline cookie-btn" onClick={() => choose("essential")}>
          Essential only
        </button>
      </div>
    </aside>
  );
}
