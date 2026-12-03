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
            {
              "@type": "Organization",
              "@id": `${site.url}/#org`,
              name: site.brand,
              url: `${site.url}/`,
              logo: {
                "@type": "ImageObject",
                url: `${site.url}${site.logo}`,
                width: 512,
                height: 512,
              },
              founder: {
                "@type": "Person",
                "@id": `${site.url}/about/#scholar`,
                name: site.scholar,
                jobTitle: "Islamic Scholar",
                url: `${site.url}/about/#scholar`,
              },
              telephone: "+923029290111",
              areaServed: "Worldwide",
              knowsAbout: ["Salat al-Istikhara", "Islamic Consultation", "Marriage Guidance", "Quran and Sunnah Duas"],
              address: [
                { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
                { "@type": "PostalAddress", addressLocality: "Manchester", addressCountry: "GB" },
              ],
              contactPoint: [
                { "@type": "ContactPoint", contactType: "customer support", telephone: "+923029290111", areaServed: "PK", availableLanguage: ["Urdu", "English"] },
                { "@type": "ContactPoint", contactType: "customer support", telephone: "+447865735327", areaServed: "GB", availableLanguage: ["Urdu", "English"] },
              ],
            },
            { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.brand, url: `${site.url}/`, inLanguage: "en", publisher: { "@id": `${site.url}/#org` } },
            { "@type": "FAQPage", mainEntity: homeFaqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
          ],
        }}
      />
      <HomeSections />
    </>
  );
}
