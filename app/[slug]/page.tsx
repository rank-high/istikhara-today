import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageView from "@/components/PageView";
import { allPages, getPage, shareImage, site } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return allPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};
  // The square collage does not work as a link preview, so those pages use the wide share image.
  const image = page.image && !page.image.src.includes("/istikharatoday.com.webp") ? page.image.src : shareImage;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${page.slug}/` },
    openGraph: { title: page.title, description: page.description, url: `/${page.slug}/`, siteName: site.brand, type: "website", images: [`${site.url}${image}`] },
  };
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();
  return <PageView page={page} />;
}
