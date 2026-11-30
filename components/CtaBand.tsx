import { site } from "@/lib/content";

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container">
        <h2>Want to discuss? Contact us</h2>
        <p>Speak to {site.expert} for istikhara, Rohani Ilaj and spiritual guidance. Your details stay confidential.</p>
        <div className="cta-row">
          <a className="btn" href={site.callHref}>Call Now</a>
          <a className="btn btn-wa" href={site.whatsappHref}>WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}
