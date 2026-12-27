"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { fileItems } from "@/data/content";
import { toArabicDigits } from "@/lib/digits";
import styles from "./FilesSection.module.css";

const filters = [
  { label: "كل الملفات", type: null },
  { label: "دراسات", type: "دراسة" },
  { label: "تقارير", type: "تقرير" },
  { label: "وثائق", type: "وثيقة" },
] as const;

/* عدد المجلدات الظاهرة في الدرج */
const visible = 4;

const countOf = (type: string | null) => fileItems.filter((file) => !type || file.type === type).length;

/* إضاءة خفيفة تتبع المؤشر على سطح المجلد */
function handlePointerMove(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
}

/* تأثير اللوح الجانبي: ضوء هادئ يتبع المؤشر وأقواس تنزاح قليلاً */
function handlePanelMove(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const panel = event.currentTarget.firstElementChild as HTMLElement;
  const box = panel.getBoundingClientRect();
  const x = event.clientX - box.left;
  const y = event.clientY - box.top;
  panel.style.setProperty("--x", `${x}px`);
  panel.style.setProperty("--y", `${y}px`);
  panel.style.setProperty("--shift", `${(x / box.width - 0.5) * -14}px`);
}

export function FilesSection() {
  const [type, setType] = useState<string | null>(null);
  const [open, setOpen] = useState(0);
  const [isAuto, setIsAuto] = useState(true);
  const [isHeld, setIsHeld] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const files = fileItems.filter((file) => !type || file.type === type).slice(0, visible);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setIsAuto(false);
    const node = drawerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.section} id="files" aria-labelledby="files-title">
      <div className={styles.inner}>
        <div className={styles.intro} onPointerMove={handlePanelMove}>
          <span className={styles.panel} aria-hidden="true">
            <svg className={styles.arches} viewBox="0 0 300 220">
              {[0, 1, 2, 3].map((step) => {
                const half = 138 - step * 30;
                const top = 8 + step * 34;
                return <path key={step} d={`M${150 - half} 220V${top + 96}C${150 - half} ${top + 44} ${150 - half * 0.45} ${top + 30} 150 ${top}C${150 + half * 0.45} ${top + 30} ${150 + half} ${top + 44} ${150 + half} ${top + 96}V220`} />;
              })}
            </svg>
          </span>
          <span className={styles.kicker}>٠٢ / مكتبة الهيئة</span>
          <h2 id="files-title">ملفات وتقارير</h2>
          <div className={styles.filters} role="group" aria-label="تصفية حسب نوع الملف">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter.label}
                aria-pressed={type === filter.type}
                onClick={() => { setType(filter.type); setOpen(0); }}
              >
                <span>{filter.label}</span>
                <b>{toArabicDigits(countOf(filter.type))}</b>
              </button>
            ))}
          </div>
          <Link className={styles.allLink} href="/files">استكشف المكتبة <span aria-hidden="true">←</span></Link>
        </div>

        <div
          className={`${styles.drawer} ${isHeld || !isVisible ? styles.paused : ""}`}
          ref={drawerRef}
          onPointerEnter={(event) => event.pointerType === "mouse" && setIsHeld(true)}
          onPointerLeave={() => setIsHeld(false)}
          onFocus={(event) => event.target.matches(":focus-visible") && setIsHeld(true)}
          onBlur={() => setIsHeld(false)}
          // اللمس يعني أن الزائر يقرأ: نوقف التقليب التلقائي
          onPointerDown={(event) => event.pointerType !== "mouse" && setIsAuto(false)}
        >
          {/* الملف المسحوب: يطلع لفوق من الدرج */}
          <div className={styles.pullout}>
            {files.map((file, index) => (
              <article
                className={`${styles.paper} ${index === open ? styles.out : ""}`}
                id={`file-paper-${index}`}
                key={file.href}
                onPointerMove={handlePointerMove}
              >
                <span className={styles.paperTab} aria-hidden="true">{file.type}</span>
                <div className={styles.paperBody}>
                  <div className={styles.details}>
                    <h3>{file.title}</h3>
                    <dl>
                      <div><dt>النوع</dt><dd>{file.type}</dd></div>
                      <div><dt>تاريخ النشر</dt><dd>{file.date}</dd></div>
                      <div><dt>الحجم</dt><dd>{file.size}</dd></div>
                    </dl>
                    <div className={styles.actions}>
                      <a className={styles.primary} href={file.href} target="_blank" rel="noopener noreferrer">قراءة الملف</a>
                      <a className={styles.secondary} href={file.href} download>تحميل <span aria-hidden="true">↓</span></a>
                    </div>
                  </div>
                  <div className={styles.sheet} aria-hidden="true">
                    <small>الهيئة العالمية للسنة النبوية</small>
                    <strong>{file.title}</strong>
                    <i /><i /><i />
                    <em>PDF</em>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <ul className={styles.stack}>
            {files.map((file, index) => {
              const isOpen = index === open;
              return (
                <li
                  className={`${styles.folder} ${isOpen ? styles.isOpen : ""}`}
                  key={file.href}
                  style={{ "--i": index } as CSSProperties}
                  onPointerMove={handlePointerMove}
                >
                  <span className={styles.tab} aria-hidden="true">{file.type}</span>
                  <div className={styles.body}>
                    <div className={styles.header}>
                      <button
                        type="button"
                        className={styles.pick}
                        aria-expanded={isOpen}
                        aria-controls={`file-paper-${index}`}
                        onClick={() => setOpen(index)}
                      >
                        {file.title}
                      </button>
                      <span className={styles.size}>{file.size}</span>
                      <a className={styles.quick} href={file.href} target="_blank" rel="noopener noreferrer" aria-label={`فتح الملف: ${file.title}`}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 17 7 7M7 7v9M7 7h9" /></svg>
                      </a>
                      {isOpen && isAuto && (
                        <span className={styles.progress} onAnimationEnd={() => setOpen((index + 1) % files.length)} />
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
