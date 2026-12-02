import Icon from "./Icons";
import { site } from "@/lib/content";

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <p className="eyebrow">Ready when you are</p>
          <h2>Talk through your decision with us</h2>
          <p>Send a message in Urdu, Roman Urdu or English. Ask about timing and any fee before you start.</p>
        </div>
        <div className="cta-row">
          <a className="btn btn-wa btn-lg" href={site.whatsappHref}>Message on WhatsApp</a>
          <a className="btn btn-outline btn-lg" href={site.callHref}><Icon name="phone" /> Call {site.phone}</a>
        </div>
      </div>
    </section>
  );
}
