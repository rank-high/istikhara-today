import { reviews } from "@/content/reviews";

export default function Reviews() {
  if (reviews.length === 0) return null;
  return (
    <section className="section section-dark" id="reviews">
      <div className="container">
        <h2 className="line-title">What clients say</h2>
        <div className="review-grid">
          {reviews.map((r) => (
            <figure key={r.name + r.text.slice(0, 12)} className="review">
              <blockquote>{r.text}</blockquote>
              <figcaption>
                <span className="review-av" aria-hidden="true">{r.name.charAt(0)}</span>
                <span><strong>{r.name}</strong><small>{r.city ? `${r.city} · ` : ""}Shared with permission</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="review-note">Experiences are personal and do not predict any outcome.</p>
      </div>
    </section>
  );
}
