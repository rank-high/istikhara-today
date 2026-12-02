import Icon from "./Icons";
import { site } from "@/lib/content";

// Fixed bottom bar on phones; floating WhatsApp buttons (PK + UK) on larger screens.
export default function FloatingContact() {
  const waSvg = (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.47-.72-1.7-.8s-.39-.13-.56.12-.64.8-.78.97-.29.19-.54.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.72-1.33a.45.45 0 0 0-.02-.43c-.06-.12-.56-1.35-.77-1.85s-.4-.42-.56-.43h-.48a.92.92 0 0 0-.67.31 2.8 2.8 0 0 0-.87 2.08 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.69 2.23.75 3.03.63a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .15-1.2c-.06-.11-.23-.17-.48-.3z" />
    </svg>
  );

  return (
    <div className="contact-bar" role="region" aria-label="Contact us">
      <a className="bar-wa" href={site.whatsappHref} aria-label={`WhatsApp Pakistan ${site.phone}`}>
        {waSvg}
        <span>WA PK</span>
      </a>
      <a className="bar-wa bar-wa-uk" href={site.whatsappUkHref} aria-label={`WhatsApp United Kingdom ${site.phoneUk}`}>
        {waSvg}
        <span>WA UK</span>
      </a>
      <a className="bar-call" href={site.callHref} aria-label={`Call Pakistan ${site.phone}`}>
        <Icon name="phone" />
        <span>Call PK</span>
      </a>
      <a className="bar-call" href={site.callUkHref} aria-label={`Call United Kingdom ${site.phoneUk}`}>
        <Icon name="phone" />
        <span>Call UK</span>
      </a>
    </div>
  );
}
