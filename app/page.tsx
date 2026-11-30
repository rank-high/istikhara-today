import type { Metadata } from "next";
import HomeSections, { homeFaqs } from "@/components/HomeSections";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/content";

const title = "Online Istikhara and Rohani Ilaj | Istikhara Today";
const description =
  "Online istikhara and rohani ilaj guidance for marriage, family, work and spiritual concerns. Contact Istikhara Today by phone or WhatsApp.";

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
            { "@type": "Organization", "@id": `${site.url}/#org`, name: site.brand, url: `${site.url}/`, logo: `${site.url}${site.logo}`, telephone: "+923200455167" },
            { "@type": "WebSite", name: site.brand, url: `${site.url}/` },
            { "@type": "FAQPage", mainEntity: homeFaqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
          ],
        }}
      />
      <HomeSections />
    </>
  );
}
