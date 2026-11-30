import type { Metadata } from "next";
import HomeSections from "@/components/HomeSections";
import { getPage } from "@/lib/content";

const home = getPage("");

export const metadata: Metadata = {
  title: { absolute: home?.seoTitle || "Online Istikhara in UK | istikhara.today" },
  description: home?.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return <HomeSections article={home?.html ?? ""} />;
}
