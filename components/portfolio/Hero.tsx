"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { projects } from "@/data/projects";

// На круге ровно 10 мест (радиус в .orbit): если работ больше, они закрывают друг друга.
// Поэтому в ленте избранные, светлые и тёмные через одну, а все работы стоят в списке ниже.
const FEATURED = ["clientradar", "ardea-objects", "polkan", "veritas-law", "gus", "aurelia-residences", "periskop", "vanta-athletics", "kompot", "wedding-invitation"];
const featured = FEATURED.flatMap((id) => projects.find((project) => project.id === id) ?? []);
const STEP = 360 / featured.length;
const DRIFT = 3.2; // градусов в секунду

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);

  useEffect(() => {
    const stageEl = stage.current;
    const ringEl = ring.current;
    if (!stageEl || !ringEl) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let angle = 0;
    let velocity = 0;
    let frame = 0;
    let last = 0;
    let visible = false;
    let pointer: { id: number; x: number; start: number } | null = null;

    const paint = () => { ringEl.style.setProperty("--spin", `${angle}deg`); };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!pointer) {
        velocity *= Math.exp(-2.6 * dt);
        angle += (velocity + (still.matches ? 0 : DRIFT)) * dt;
        paint();
      }
      frame = visible ? requestAnimationFrame(tick) : 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
    });
    observer.observe(stageEl);

    let movedAt = 0;
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      pointer = { id: e.pointerId, x: e.clientX, start: e.clientX };
      movedAt = performance.now();
      dragged.current = false;
      velocity = 0;
    };
    const move = (e: PointerEvent) => {
      if (!pointer || e.pointerId !== pointer.id) return;
      const delta = ((e.clientX - pointer.x) / stageEl.clientWidth) * 70;
      const now = performance.now();
      if (Math.abs(e.clientX - pointer.start) > 6) dragged.current = true;
      velocity = Math.max(-140, Math.min(140, delta / Math.max(0.008, (now - movedAt) / 1000)));
      movedAt = now;
      pointer.x = e.clientX;
      angle -= delta;
      velocity = -velocity;
      paint();
    };
    const up = (e: PointerEvent) => {
      if (pointer?.id !== e.pointerId) return;
      if (still.matches || performance.now() - movedAt > 90) velocity = 0;
      pointer = null;
    };
    stageEl.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      stageEl.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <section id="top" className="hero">
      <div className="hero-copy">
        <h1>Сайты под ключ</h1>
        <p>Лендинги, сайты компаний и магазины, а ещё Telegram-боты и AI-сервисы. Каждую работу ниже можно открыть и посмотреть вживую.</p>
      </div>
      {/* Дублирует список работ ниже, поэтому скрыто от скринридера и клавиатуры */}
      <div ref={stage} className="orbit" aria-hidden="true">
        <div ref={ring} className="orbit-ring">
          {featured.map((project, index) => (
            <a
              key={project.id}
              href={`#${project.id}`}
              tabIndex={-1}
              draggable={false}
              onClick={(event) => { if (dragged.current) event.preventDefault(); }}
              style={{ "--at": `${index * STEP}deg` } as React.CSSProperties}
            >
              <Image src={`/work/${project.shot}-cover.webp`} alt="" fill sizes="(max-width: 767px) 80vw, 60vw" draggable={false} priority={index < 2 || index === featured.length - 1} loading={index < 2 || index === featured.length - 1 ? undefined : "eager"} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
