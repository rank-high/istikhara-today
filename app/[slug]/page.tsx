import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageView from "@/components/PageView";
import { allPages, getPage } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return allPages.filter((p) => p.slug).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};
  return {
    title: page.seoTitle || `${page.title} | istikharatoday.com`,
    description: page.description || undefined,
    alternates: { canonical: `/${page.slug}/` },
  };
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();
  return <PageView page={page} />;
}
