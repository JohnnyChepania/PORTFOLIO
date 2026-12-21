const services = [
  ["Сайты и лендинги", "Для клуба, застройщика, юристов, бюро или события. На Next.js, WordPress, Tilda и Framer."],
  ["Интернет-магазины", "Каталог, карточки товаров, избранное и корзина."],
  ["SaaS и веб-приложения", "Интерфейсы сервисов: задачи, проекты, аналитика, личное пространство."],
  ["Telegram-боты", "Принимают заявки, собирают данные, распределяют задачи и отвечают пользователю."],
  ["AI и автоматизация", "Инструменты для контента и связки между сервисами, Telegram и AI, которые убирают рутину."],
];

const steps = ["Разбираюсь в задаче", "Прорабатываю структуру", "Собираю интерфейс", "Тестирую и запускаю"];

export function Services() {
  return (
    <>
      <section id="services" className="wrap services" aria-labelledby="services-heading">
        <h2 id="services-heading">Что делаю</h2>
        <ul>
          {services.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </ul>
      </section>
      <section id="about" className="wrap about" aria-labelledby="about-heading">
        <h2 id="about-heading">Обо мне</h2>
        <div>
          <p className="about-lead">Создаю сайты и цифровые продукты с помощью современных frontend-инструментов и AI. Мне важны сильный визуал, понятная структура и результат, который сразу можно использовать в работе.</p>
          <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
        </div>
      </section>
    </>
  );
}
