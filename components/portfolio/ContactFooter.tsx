import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { services } from "@/data/services";
import { TELEGRAM } from "@/lib/site";

export function ContactFooter() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2>Есть задача?</h2>
        <div className="contact-row">
          <p>Расскажите, что нужно сделать. Обсудим формат и сроки.</p>
          <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="contact-cta">Написать в Telegram <ArrowUpRight size={22} weight="bold" aria-hidden="true" /></a>
        </div>
        <nav className="contact-links" aria-label="Услуги">
          {services.map((item) => <Link key={item.slug} href={`/uslugi/${item.slug}`}>{item.name}</Link>)}
        </nav>
        <div className="contact-end">
          <span>© 2026 Валера Масюта (Valera Masiuta)</span>
          <a href="https://github.com/JohnnyChepania" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="#top">Наверх</a>
        </div>
      </div>
    </footer>
  );
}
