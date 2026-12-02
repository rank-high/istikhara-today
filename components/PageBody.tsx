import { autolink } from "@/lib/autolink";

// Page HTML, with the dua recitation player wherever the copy has an <!--audio--> marker.
// `path` is this page's own URL; it is used to add internal links without linking a page to itself.
const AUDIO = "/uploads/2021/04/Istikhara-Dua.mp3?v=2";

export default function PageBody({ html, path }: { html: string; path?: string }) {
  const linked = path ? autolink(html, path) : html;
  const [before, after] = linked.split("<!--audio-->");
  if (after === undefined) return <div dangerouslySetInnerHTML={{ __html: before }} />;
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: before }} />
      <h3>Listen to the istikhara dua</h3>
      <audio className="dua-audio" controls preload="none" src={AUDIO}>
        <a href={AUDIO}>Download the Istikhara Dua (MP3)</a>
      </audio>
      <div dangerouslySetInnerHTML={{ __html: after }} />
    </>
  );
}
