"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { memberItems } from "@/data/content";
import { toArabicDigits } from "@/lib/digits";
import styles from "./MembersCarousel.module.css";

const total = memberItems.length;
const half = Math.floor(total / 2);

/* بُعد البطاقة عن البطاقة الوسطى، بسلايدر دائري بلا نهاية */
const offsetFrom = (index: number, active: number) => ((index - active + total + half) % total) - half;

function ArrowButton({ label, chevron, className, onClick }: { label: string; chevron: string; className: string; onClick: () => void }) {
  return (
    <button type="button" className={`${styles.arrow} ${className}`} onClick={onClick} aria-label={label}>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path className={styles.star} d="M45.2 24 39 30.2V39h-8.8L24 45.2 17.8 39H9v-8.8L2.8 24 9 17.8V9h8.8L24 2.8 30.2 9H39v8.8Z" />
        <path className={styles.chevron} d={chevron} />
      </svg>
    </button>
  );
}

export function MembersCarousel() {
  const [{ active, previous }, setSlide] = useState({ active: 0, previous: 0 });
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHeld, setIsHeld] = useState(false);
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setIsPlaying(false);
  }, []);

  const goTo = (index: number) => setSlide((slide) => ({ active: (index + total) % total, previous: slide.active }));
  const move = (step: number) => setSlide((slide) => ({ active: (slide.active + step + total) % total, previous: slide.active }));

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? 1 : -1);
  }

  function handlePointerDown(event: PointerEvent) {
    dragStart.current = event.clientX;
    dragged.current = false;
    if (event.pointerType !== "mouse") setIsHeld(true);
  }

  function handlePointerUp(event: PointerEvent) {
    if (event.pointerType !== "mouse") setIsHeld(false);
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(distance) < 40) return;
    dragged.current = true;
    move(distance > 0 ? 1 : -1);
  }

  return (
    <div
      className={`${styles.carousel} ${isHeld ? styles.held : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="شعارات المنظمات الأعضاء"
      onKeyDown={handleKeyDown}
      onPointerEnter={(event) => event.pointerType === "mouse" && setIsHeld(true)}
      onPointerLeave={() => setIsHeld(false)}
      onFocus={(event) => event.target.matches(":focus-visible") && setIsHeld(true)}
      onBlur={() => setIsHeld(false)}
    >
      <div className={styles.viewport}>
        <div
          className={styles.stage}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { dragStart.current = null; setIsHeld(false); }}
        >
          {memberItems.map((member, index) => {
            const offset = offsetFrom(index, active);
            const depth = Math.abs(offset);
            // البطاقة التي تنتقل من طرف لآخر تقفز دون أن تعبر أمام البقية
            const jumped = Math.abs(offset - offsetFrom(index, previous)) > half;
            return (
              <div
                className={`${styles.slide} ${offset === 0 ? styles.current : ""} ${depth > 2 ? styles.away : ""} ${jumped ? styles.jumped : ""}`}
                key={member.image}
                style={{ "--offset": offset, "--depth": depth, zIndex: total - depth } as CSSProperties}
                role="group"
                aria-roledescription="slide"
                aria-label={`${toArabicDigits(index + 1)} من ${toArabicDigits(total)}`}
                aria-hidden={depth > 2}
                onClick={() => { if (!dragged.current) goTo(index); }}
              >
                <article className={styles.card}>
                  <span className={styles.ornament} aria-hidden="true" />
                  <div className={styles.logo} style={{ background: member.background }}>
                    <Image src={member.image} alt={`شعار ${member.name}`} fill sizes="190px" draggable={false} />
                  </div>
                  <h3>{member.name}</h3>
                </article>
              </div>
            );
          })}
        </div>
        <ArrowButton label="المنظمة السابقة" chevron="M21 17l7 7-7 7" className={styles.previous} onClick={() => move(-1)} />
        <ArrowButton label="المنظمة التالية" chevron="M27 17l-7 7 7 7" className={styles.next} onClick={() => move(1)} />
      </div>

      <div className={styles.pagination}>
        {memberItems.map((member, index) => (
          <button
            type="button"
            key={member.image}
            className={styles.dot}
            onClick={() => goTo(index)}
            aria-label={member.name}
            aria-current={index === active}
          >
            {index === active && isPlaying && <span className={styles.progress} onAnimationEnd={() => move(1)} />}
          </button>
        ))}
        <button
          type="button"
          className={styles.play}
          onClick={() => setIsPlaying((playing) => !playing)}
          aria-label={isPlaying ? "إيقاف الحركة التلقائية" : "تشغيل الحركة التلقائية"}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
            <path d={isPlaying ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5v14l11-7z"} />
          </svg>
        </button>
      </div>
    </div>
  );
}
