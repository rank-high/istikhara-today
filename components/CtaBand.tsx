import { site } from "@/lib/content";

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container">
        <h2>Want to discuss? Contact us</h2>
        <p>Call or message us about istikhara, rohani ilaj or a private matter.</p>
        <div className="cta-row">
          <a className="btn" href={site.callHref}>Call Now</a>
          <a className="btn btn-wa" href={site.whatsappHref}>WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}
