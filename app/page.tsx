import type { Metadata } from "next";
import HomeSections, { homeFaqs } from "@/components/HomeSections";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";

const title = "Online Istikhara and Islamic Guidance | Istikhara Today";
const description =
  "Online istikhara and Islamic guidance for Pakistan, UK and worldwide: marriage, family, work and career decisions by phone or WhatsApp.";

export const metadata: Metadata = buildMetadata({
  title,
  description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: homeFaqs.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }}
      />
      <HomeSections />
    </>
  );
}
