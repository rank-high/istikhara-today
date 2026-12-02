import Icon from "./Icons";
import { site } from "@/lib/content";

export default function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <p className="eyebrow">Ready when you are · {site.scholar}</p>
          <h2>Talk through your decision with us</h2>
          <p>Message or call our Pakistan ({site.addressPk}) or UK ({site.addressUk}) desk in Urdu, Roman Urdu or English.</p>
        </div>
        <div className="cta-row">
          <a className="btn btn-wa btn-lg" href={site.whatsappHref}>WhatsApp PK</a>
          <a className="btn btn-gold btn-lg" href={site.whatsappUkHref}>WhatsApp UK</a>
          <a className="btn btn-outline btn-lg" href={site.callHref}><Icon name="phone" /> Call PK: {site.phone}</a>
          <a className="btn btn-outline btn-lg" href={site.callUkHref}><Icon name="phone" /> Call UK: {site.phoneUk}</a>
        </div>
      </div>
    </section>
  );
}
