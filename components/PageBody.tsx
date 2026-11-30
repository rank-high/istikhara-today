// Page HTML, with the dua recitation player wherever the copy has an <!--audio--> marker.
const AUDIO = "/uploads/2021/04/Istikhara-Dua.mp3?v=2";

export default function PageBody({ html }: { html: string }) {
  const [before, after] = html.split("<!--audio-->");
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
