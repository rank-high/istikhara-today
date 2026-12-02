export default function Faq({ items }: { items: [string, string][] }) {
  return (
    <section className="faq">
      <h2>Frequently asked questions</h2>
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}
