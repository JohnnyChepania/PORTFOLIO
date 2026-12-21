import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { TELEGRAM } from "@/components/portfolio/Header";

export function ContactFooter() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2>Есть задача?</h2>
        <div className="contact-row">
          <p>Расскажите, что нужно сделать. Обсудим формат и сроки.</p>
          <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="contact-cta">Написать в Telegram <ArrowUpRight size={22} weight="bold" aria-hidden="true" /></a>
        </div>
        <div className="contact-end">
          <span>© 2026 Valera Masiuta</span>
          <a href="https://github.com/JohnnyChepania" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="#top">Наверх</a>
        </div>
      </div>
    </footer>
  );
}
