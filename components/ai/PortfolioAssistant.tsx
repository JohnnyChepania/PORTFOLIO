"use client";

import { ArrowUpRight, PaperPlaneTilt, X } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { getAssistantReply } from "@/lib/assistant";
import { Project } from "@/data/projects";

const prompts = ["Нужен лендинг", "Сайт для SaaS", "Telegram-бот", "AI-проект"];

type Message = { from: "me" | "site"; text: string; projects?: Project[] };

export function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([{ from: "site", text: "Что вам нужно сделать? Покажу похожие работы." }]);
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [messages]);
  useEffect(() => { if (open) field.current?.focus({ preventScroll: true }); }, [open]);

  function close() { setOpen(false); toggle.current?.focus({ preventScroll: true }); }
  function ask(value: string) {
    if (!value.trim()) return;
    const reply = getAssistantReply(value);
    setMessages((current) => [...current, { from: "me", text: value }, { from: "site", text: reply.text, projects: reply.projects }]);
    setInput("");
  }

  return (
    <div className="helper" onKeyDown={(event) => { if (event.key === "Escape" && open) close(); }}>
      {open && (
        <div className="helper-panel" role="dialog" aria-label="Подбор примера">
          <div className="helper-head"><strong>Подбор примера</strong><button type="button" onClick={close} aria-label="Закрыть"><X size={20} /></button></div>
          <div className="helper-log" ref={log} aria-live="polite">
            {messages.map((message, index) => (
              <div key={index} className={`helper-${message.from}`}>
                <p>{message.text}</p>
                {message.projects?.map((project) => (
                  <a key={project.id} href={project.url} target="_blank" rel="noopener noreferrer" style={{ background: project.bg, color: project.fg }}>{project.title}<ArrowUpRight size={16} weight="bold" aria-hidden="true" /></a>
                ))}
              </div>
            ))}
          </div>
          <div className="helper-prompts">{prompts.map((prompt) => <button key={prompt} type="button" onClick={() => ask(prompt)}>{prompt}</button>)}</div>
          <form onSubmit={(event) => { event.preventDefault(); ask(input); }}>
            <input ref={field} value={input} onChange={(event) => setInput(event.target.value)} aria-label="Что нужно сделать" placeholder="Например, сайт для клиники" />
            <button type="submit" aria-label="Отправить"><PaperPlaneTilt size={18} weight="bold" /></button>
          </form>
        </div>
      )}
      <button ref={toggle} type="button" className="helper-toggle" aria-expanded={open} onClick={() => open ? close() : setOpen(true)}>Подобрать пример</button>
    </div>
  );
}
