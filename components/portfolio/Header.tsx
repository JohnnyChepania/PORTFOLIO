import Link from "next/link";
import { TELEGRAM } from "@/lib/site";

export function Header() {
  return (
    <header className="top">
      <Link href="/" className="top-name">Валера Масюта</Link>
      <nav aria-label="Разделы">
        <Link href="/#projects">Работы</Link>
        <Link href="/#services" className="top-wide">Услуги</Link>
        <Link href="/#about" className="top-wide">Обо мне</Link>
        <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="top-cta">Telegram</a>
      </nav>
    </header>
  );
}
