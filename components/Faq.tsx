export default function Faq({ items }: { items: [string, string][] }) {
  return (
    <section className="faq">
      <h2>Frequently asked questions</h2>
      {items.map(([q, a]) => (
        <div key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </div>
      ))}
    </section>
  );
}
