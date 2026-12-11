"use client";

import { useEffect } from "react";

// Tracks clicks on WhatsApp (wa.me) and phone (tel:) CTAs across the site without storing any PII.
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
      if (!href.startsWith("https://wa.me/") && !href.startsWith("tel:")) return;

      const channel = href.startsWith("tel:") ? "phone_call" : "whatsapp_click";
      const office = href.includes("447865735327") ? "uk" : "pk";
      const placement = anchor.closest("header")
        ? "header"
        : anchor.closest("footer")
          ? "footer"
          : anchor.closest("aside")
            ? "sidebar"
            : anchor.closest(".contact-bar")
              ? "floating_bar"
              : "content";

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "contact_click",
        contact_channel: channel,
        contact_office: office,
        contact_placement: placement,
        page_path: window.location.pathname,
      });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
