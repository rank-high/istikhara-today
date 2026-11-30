/* eslint-disable @next/next/no-img-element */
import { serviceGraphics } from "@/lib/content";

// Replaces the WordPress image carousel with a scrollable strip that needs no JavaScript.
export default function ServiceGallery() {
  return (
    <ul className="gallery" aria-label="Istikhara services">
      {serviceGraphics.map((g) => (
        <li key={g.src}>
          <img src={g.src} alt={g.alt} width={300} height={300} loading="lazy" decoding="async" />
        </li>
      ))}
    </ul>
  );
}
