import Link from "next/link";
import { getCategory, type Guide } from "@/content/guides";

export default function GuideCard({ guide }: { guide: Guide }) {
  const cat = getCategory(guide.category);
  return (
    <Link href={`/guides/${guide.slug}/`} className="guide-card">
      {cat && <span className="guide-tag">{cat.label}</span>}
      <span className="guide-title">{guide.h1}</span>
      <span className="guide-desc">{guide.answer}</span>
      <span className="guide-meta">{guide.minutes} min read</span>
    </Link>
  );
}
