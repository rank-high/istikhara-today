import type { Metadata } from "next";
import { shareImage, site } from "@/lib/content";

type MetadataInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  modifiedTime?: string;
};

// Standardized page metadata helper so child routes never lose og:locale, 1200x630 image metadata, or matching Twitter tags.
export function buildMetadata({
  title,
  description,
  path,
  type = "website",
  modifiedTime,
}: MetadataInput): Metadata {
  const imageUrl = `${site.url}${shareImage}`;
  const ogImage = {
    url: imageUrl,
    width: 1200,
    height: 630,
    alt: title,
  };

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.brand,
      locale: "en_GB",
      type,
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
