"use client";

import { toArabicDigits } from "@/lib/digits";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import styles from "./StatsSection.module.css";

const stats = [
  { label: "الإصدارات", value: 43, icon: "books" },
  { label: "الإعلام", value: 22, icon: "media" },
  { label: "المنظمات", value: 29, icon: "organizations" },
] as const;

/* مدة اكتمال كل دائرة، والفاصل بين بداية دائرة وأخرى (بالمللي ثانية) */
const duration = 1600;
const offset = 250;

/* static: العرض النهائي (بدون حركة) — waiting: قبل الظهور — playing: العدّ */
type Phase = "static" | "waiting" | "playing";

function StatIcon({ name }: { name: (typeof stats)[number]["icon"] }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {name === "books" && <path d="M12 6.5C10 5 7 4.6 3.5 5.200v13c3.500-.6 6.500-.2 8.500 1.300 2-1.500 5-1.900 8.500-1.300v-13C17 4.600 14 5 12 6.500Zm0 0v13" />}
      {name === "media" && <><circle cx="12" cy="10" r="2" /><path d="M12 12v8M9 20h6M8 6a5.500 5.500 0 0 0 0 8M16 6a5.500 5.500 0 0 1 0 8M5 3.500a9.500 9.500 0 0 0 0 13M19 3.500a9.500 9.500 0 0 1 0 13" /></>}
      {name === "organizations" && <path d="M3 20h18M5 20V10M9.500 20V10M14.500 20V10M19 20V10M3 10h18L12 4 3 10Z" />}
    </svg>
  );
}

/* دائرة مقسّمة بعدد العناصر: كل شرطة تمثل وحدة واحدة */
function Ring({ value, icon, phase, delay }: { value: number; icon: (typeof stats)[number]["icon"]; phase: Phase; delay: number }) {
  const [count, setCount] = useState<number>(value);

  useEffect(() => {
    if (phase !== "playing") {
      setCount(phase === "waiting" ? 0 : value);
      return;
    }
    let frame = 0;
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const progress = Math.min(Math.max((now - start) / duration, 0), 1);
      setCount(Math.ceil(progress * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, phase, delay]);

  return (
    <div className={styles.ring}>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle className={styles.outline} cx="100" cy="100" r="98" />
        <circle className={styles.disc} cx="100" cy="100" r="72" />
        {Array.from({ length: value }, (_, index) => (
          <line
            key={index}
            className={`${styles.tick} ${index < count ? styles.lit : ""}`}
            x1="100" y1="9" x2="100" y2="20"
            transform={`rotate(${Math.round((36000 * index) / value) / 100} 100 100)`}
          />
        ))}
      </svg>
      <div className={styles.center}>
        <span className={styles.icon} aria-hidden="true"><StatIcon name={icon} /></span>
        <strong className={styles.value}>
          <span aria-hidden="true">{toArabicDigits(count)}</span>
          <span className={styles.srOnly}>{toArabicDigits(value)}</span>
        </strong>
      </div>
    </div>
  );
}

export function StatsSection() {
  const [phase, setPhase] = useState<Phase>("static");
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPhase("waiting");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPhase("playing");
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  /* موضع الماوس يُمرَّر للخلفية عبر متغيرات CSS بدون إعادة رسم المكوّن */
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const section = event.currentTarget;
    const box = section.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    section.style.setProperty("--x", `${x}px`);
    section.style.setProperty("--y", `${y}px`);
    section.style.setProperty("--shift-x", `${(x / box.width - 0.5) * -18}px`);
    section.style.setProperty("--shift-y", `${(y / box.height - 0.5) * -14}px`);
  }

  return (
    <section
      className={styles.section}
      id="statistics"
      aria-labelledby="statistics-title"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
    >
      <span className={styles.pattern} aria-hidden="true" />
      <span className={styles.glow} aria-hidden="true" />
      <span className={styles.reveal} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.heading}>
          <span className={styles.kicker}>٠٦ / الهيئة في أرقام</span>
          <h2 id="statistics-title">إحصائيات <span>الهيئة</span></h2>
          <span className={styles.headingLine} aria-hidden="true" />
        </div>
        <ul className={styles.stats}>
          {stats.map((stat, index) => (
            <li className={styles.stat} key={stat.label} style={{ "--column": index } as CSSProperties}>
              <Ring value={stat.value} icon={stat.icon} phase={phase} delay={index * offset} />
              <h3>{stat.label}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
