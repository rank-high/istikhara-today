"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { serviceGraphics } from "@/lib/content";

// Swipeable slideshow built on CSS scroll-snap. It auto-advances, pauses on hover, focus or touch,
// and stays still for visitors who prefer reduced motion.
export default function ServiceGallery() {
  const track = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);

  const step = useCallback((dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const amount = card ? card.getBoundingClientRect().width + 16 : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * amount, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => step(1), 3500);
    return () => clearInterval(id);
  }, [paused, step]);

  return (
    <div
      className="slider"
      role="region"
      aria-roledescription="carousel"
      aria-label="Istikhara services"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <ul className="slider-track" ref={track}>
        {serviceGraphics.map((g, i) => (
          <li key={g.src} aria-roledescription="slide" aria-label={`${i + 1} of ${serviceGraphics.length}`}>
            <Link href={g.href}>
              <img src={g.src} alt={g.alt} width={600} height={600} loading="lazy" decoding="async" />
            </Link>
          </li>
        ))}
      </ul>
      <button type="button" className="slider-btn slider-prev" aria-label="Previous slide" onClick={() => step(-1)}>‹</button>
      <button type="button" className="slider-btn slider-next" aria-label="Next slide" onClick={() => step(1)}>›</button>
    </div>
  );
}
