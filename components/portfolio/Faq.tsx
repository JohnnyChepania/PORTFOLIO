import type { Faq as Item } from "@/lib/site";

export function Faq({ items }: { items: Item[] }) {
  return (
    <section id="faq" className="wrap faq" aria-labelledby="faq-heading">
      <h2 id="faq-heading">Вопросы</h2>
      <div>
        {items.map(([question, answer]) => (
          <details key={question}><summary><h3>{question}</h3></summary><p>{answer}</p></details>
        ))}
      </div>
    </section>
  );
}
