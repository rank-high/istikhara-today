"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { serviceGraphics } from "@/lib/content";

const DELAY = 4000;

// Centre-focus slideshow on CSS scroll-snap: the active slide is enlarged and glows, the others dim.
// Auto-advances with a progress bar; pauses on hover, focus or touch; still for reduced motion.
export default function ServiceGallery() {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = serviceGraphics.length;

  const goTo = useCallback((i: number) => {
    const el = track.current;
    const slide = el?.children[(i + total) % total] as HTMLElement | undefined;
    if (!el || !slide) return;
    el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.clientWidth) / 2, behavior: "smooth" });
  }, [total]);

  // work out which slide sits nearest the centre while scrolling or swiping
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let dist = Infinity;
      Array.from(el.children).forEach((c, i) => {
        const s = c as HTMLElement;
        const d = Math.abs(s.offsetLeft + s.clientWidth / 2 - mid);
        if (d < dist) { dist = d; best = i; }
      });
      setActive(best);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => goTo(active + 1), DELAY);
    return () => clearTimeout(id);
  }, [active, paused, goTo]);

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
          <li key={g.src} className={i === active ? "is-active" : undefined} aria-roledescription="slide" aria-label={`${i + 1} of ${total}`}>
            <Link href={g.href} tabIndex={i === active ? 0 : -1}>
              <img src={g.src} alt={g.alt} width={600} height={600} loading="lazy" decoding="async" />
              <span className="slide-cap">
                <strong>{g.title}</strong>
                <small>{g.blurb}</small>
                <span className="slide-go">Read more →</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <button type="button" className="slider-btn slider-prev" aria-label="Previous slide" onClick={() => goTo(active - 1)}>‹</button>
      <button type="button" className="slider-btn slider-next" aria-label="Next slide" onClick={() => goTo(active + 1)}>›</button>
      <div className="slider-dots">
        {serviceGraphics.map((g, i) => (
          <button
            key={g.src}
            type="button"
            className={i === active ? "dot is-active" : "dot"}
            aria-label={`Show ${g.title}`}
            aria-current={i === active}
            onClick={() => goTo(i)}
          >
            {i === active && !paused && <i key={active} style={{ animationDuration: `${DELAY}ms` }} />}
          </button>
        ))}
      </div>
    </div>
  );
}
