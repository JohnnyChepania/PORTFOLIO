export const TELEGRAM = "https://t.me/valery_masiuta";

export function Header() {
  return (
    <header className="top">
      <a href="#top" className="top-name">Valera Masiuta</a>
      <nav aria-label="Разделы">
        <a href="#projects">Работы</a>
        <a href="#services" className="top-wide">Услуги</a>
        <a href="#about" className="top-wide">Обо мне</a>
        <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="top-cta">Telegram</a>
      </nav>
    </header>
  );
}
