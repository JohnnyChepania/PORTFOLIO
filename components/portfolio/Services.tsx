import Link from "next/link";
import { services } from "@/data/services";

const steps = ["Разбираюсь в задаче", "Прорабатываю структуру", "Собираю интерфейс", "Тестирую и запускаю"];

export function Services() {
  return (
    <>
      <section id="services" className="wrap services" aria-labelledby="services-heading">
        <h2 id="services-heading">Что делаю</h2>
        <ul>
          {services.map((item) => <li key={item.slug}><h3><Link href={`/uslugi/${item.slug}`}>{item.name}</Link></h3><p>{item.short}</p></li>)}
        </ul>
      </section>
      <section id="about" className="wrap about" aria-labelledby="about-heading">
        <h2 id="about-heading">Обо мне</h2>
        <div>
          <p className="about-lead">Меня зовут Валера Масюта. Создаю сайты и цифровые продукты с помощью современных frontend-инструментов и AI. Мне важны сильный визуал, понятная структура и результат, который сразу можно использовать в работе.</p>
          <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
        </div>
      </section>
    </>
  );
}
