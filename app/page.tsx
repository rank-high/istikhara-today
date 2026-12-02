import type { Metadata } from "next";
import HomeSections, { homeFaqs } from "@/components/HomeSections";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/content";

const title = "Online Istikhara and Islamic Guidance | Istikhara Today";
const description =
  "Online istikhara and Islamic guidance about marriage, family, work and other decisions. Contact Istikhara Today by phone or WhatsApp.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: site.brand, type: "website", images: [`${site.url}/uploads/2021/07/istikharatoday.com.webp?v=3`] },
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            { "@type": "Organization", "@id": `${site.url}/#org`, name: site.brand, url: `${site.url}/`, logo: `${site.url}${site.logo}`, telephone: "+923200455167", areaServed: "Worldwide", contactPoint: { "@type": "ContactPoint", contactType: "customer support", telephone: "+923200455167", availableLanguage: ["Urdu", "English"] } },
            { "@type": "WebSite", name: site.brand, url: `${site.url}/` },
            { "@type": "FAQPage", mainEntity: homeFaqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
          ],
        }}
      />
      <HomeSections />
    </>
  );
}
