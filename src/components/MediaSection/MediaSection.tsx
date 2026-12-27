"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { MediaBackdrop } from "./MediaBackdrop";
import styles from "./MediaSection.module.css";

const mediaCategories = [
  { title: "قنوات فضائية", detail: "البث المرئي", kind: "tv" },
  { title: "إذاعات راديو", detail: "البث الصوتي", kind: "radio" },
  { title: "مجلات ودوريات", detail: "النشر الدوري", kind: "magazine" },
  { title: "مواقع إلكترونية", detail: "الحضور الرقمي", kind: "web" },
  { title: "تواصل اجتماعي", detail: "المنصات الاجتماعية", kind: "social" },
] as const;

type MediaKind = (typeof mediaCategories)[number]["kind"];

/* الرسالة الثابتة التي تنتقل بين المنابر الخمسة */
const message = "بلِّغوا عنِّي ولو آيةً";
const messageSource = "صحيح البخاري";

const iconProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function MediaIcon({ kind }: { kind: MediaKind }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" {...iconProps} strokeWidth={2.6}>
      {kind === "tv" && <><path d="m21 5 11 11L43 5" /><rect x="8" y="16" width="48" height="32" rx="5" /><path d="M25 54h14M32 48v6" /></>}
      {kind === "radio" && <><rect x="9" y="23" width="46" height="28" rx="5" /><path d="m14 23 30-12M17 32h17M17 38h11M17 44h8" /><circle cx="43" cy="38" r="7" /></>}
      {kind === "magazine" && <><path d="M12 13h31a7 7 0 0 1 7 7v32H19a7 7 0 0 1-7-7V13Z" /><path d="M20 13v33a6 6 0 0 0 6 6M27 23h16M27 30h16M27 37h11" /></>}
      {kind === "web" && <><rect x="8" y="11" width="48" height="42" rx="5" /><path d="M8 22h48M17 17h1M23 17h1" /><circle cx="32" cy="37" r="10" /><path d="M22 37h20M32 27c-5 5-5 15 0 20M32 27c5 5 5 15 0 20" /></>}
      {kind === "social" && <><circle cx="16" cy="32" r="6" /><circle cx="48" cy="19" r="6" /><circle cx="48" cy="45" r="6" /><path d="m21 29 22-8M21 35l22 8" /></>}
    </svg>
  );
}

function ReactionIcon({ type }: { type: "heart" | "share" | "comment" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...iconProps}>
      {type === "heart" && <path d="M12 20S4 15 4 9.5A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.5C20 15 12 20 12 20Z" />}
      {type === "share" && <path d="m21 3-7 18-3.5-7.5L3 10l18-7ZM10.5 13.5 15 9" />}
      {type === "comment" && <path d="M20 11.5a8 7.5 0 0 1-11.6 6.7L4 20l1.4-4A7.5 7.5 0 1 1 20 11.5Z" />}
    </svg>
  );
}

export function MediaSection() {
  const [active, setActive] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHeld, setIsHeld] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const current = mediaCategories[active];
  const isRunning = isPlaying && !isHeld && isVisible;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setIsPlaying(false);
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function handleKeyDown(event: KeyboardEvent) {
    const count = mediaCategories.length;
    // الاتجاه من اليمين لليسار: السهم الأيسر ينتقل للتالي
    const next =
      event.key === "ArrowLeft" ? (active + 1) % count
      : event.key === "ArrowRight" ? (active - 1 + count) % count
      : event.key === "Home" ? 0
      : event.key === "End" ? count - 1
      : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  }

  const sceneClass = (kind: MediaKind, extra: string) =>
    `${styles.scene} ${extra} ${current.kind === kind ? styles.on : ""}`;

  return (
    <section
      className={`${styles.section} ${isRunning ? "" : styles.paused}`}
      id="media"
      aria-labelledby="media-title"
      ref={sectionRef}
    >
      <div className={styles.heading}>
        <div>
          <span className={styles.kicker}>٠٨ / الحضور الإعلامي</span>
          <h2 id="media-title">إعلامية <span>الهيئة</span></h2>
        </div>
      </div>

      <div
        className={styles.stage}
        id="media-stage"
        role="tabpanel"
        aria-labelledby={`media-tab-${current.kind}`}
      >
        <p className={styles.srOnly}>{`${current.title}: ${message} (${messageSource})`}</p>

        <MediaBackdrop kind={current.kind} />

        <div className={styles.visual} data-kind={current.kind} aria-hidden="true">
          <div className={styles.signal}><i /><i /><i /></div>

          <div className={styles.rig}>
            <span className={styles.antenna} />
            <span className={styles.stand} />
            <span className={styles.pages} />

            <div className={styles.device}>
              <div className={sceneClass("tv", styles.tv)}>
                <p className={styles.tvQuote}>{message}</p>
                <span className={styles.tvSource}>{messageSource}</span>
                <div className={styles.lowerThird}><b>إعلامية الهيئة</b><span>البث المرئي</span></div>
                <div className={styles.ticker}>
                  <div>
                    {[0, 1].map((copy) => (
                      <span key={copy}>قنوات فضائية ✦ إذاعات راديو ✦ مجلات ودوريات ✦ مواقع إلكترونية ✦ تواصل اجتماعي ✦&nbsp;</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className={sceneClass("radio", styles.radio)}>
                <span className={styles.speaker}><i /></span>
                <div className={styles.radioBody}>
                  <p className={styles.spoken}>
                    {message.split(" ").map((word, index) => (
                      <span key={word} style={{ "--i": index } as CSSProperties}>{word} </span>
                    ))}
                  </p>
                  <div className={styles.wave}>
                    {Array.from({ length: 26 }, (_, index) => (
                      <i key={index} style={{ "--i": index, "--h": `${30 + ((index * 37) % 70)}%` } as CSSProperties} />
                    ))}
                  </div>
                </div>
              </div>

              <div className={sceneClass("magazine", styles.magazine)}>
                <b className={styles.masthead}>إعلامية الهيئة</b>
                <span className={styles.medallion}><i /></span>
                <p>{message}</p>
                <small>{messageSource}</small>
                <span className={styles.flip} />
              </div>

              <div className={sceneClass("web", styles.web)}>
                <div className={styles.browserBar}>
                  <i /><i /><i />
                  <span><b>الهيئة العالمية للسنة النبوية</b></span>
                </div>
                <div className={styles.page}>
                  <div className={styles.pageHero}><p>{message}</p><small>{messageSource}</small></div>
                  <div className={styles.pageCards}><i /><i /><i /></div>
                </div>
              </div>

              <div className={sceneClass("social", styles.social)}>
                <span className={styles.notch} />
                <div className={styles.profile}>
                  <img src="/images/logo.png" alt="" />
                  <b>الهيئة العالمية<br />للسنة النبوية</b>
                </div>
                <div className={styles.post}><p>{message}</p><small>{messageSource}</small></div>
                <div className={styles.reactions}>
                  <ReactionIcon type="heart" /><ReactionIcon type="comment" /><ReactionIcon type="share" />
                </div>
                <div className={styles.skeleton}><i /><i /></div>
              </div>
            </div>

            <div className={styles.bubbles}>
              {(["heart", "share", "comment", "share", "heart", "comment"] as const).map((type, index) => (
                <span key={index}><ReactionIcon type={type} /></span>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.caption} aria-hidden="true">
          <span>{current.detail}</span>
          <strong>{current.title}</strong>
        </div>
      </div>

      <div className={styles.band}>
        <div
          className={styles.dial}
          role="tablist"
          aria-label="منابر إعلامية الهيئة"
          onKeyDown={handleKeyDown}
          onPointerEnter={(event) => event.pointerType === "mouse" && setIsHeld(true)}
          onPointerLeave={() => setIsHeld(false)}
          onFocus={(event) => event.target.matches(":focus-visible") && setIsHeld(true)}
          onBlur={() => setIsHeld(false)}
        >
          <span className={styles.needle} style={{ "--i": active } as CSSProperties} aria-hidden="true" />
          {mediaCategories.map((category, index) => (
            <button
              type="button"
              role="tab"
              id={`media-tab-${category.kind}`}
              key={category.kind}
              ref={(node) => { tabsRef.current[index] = node; }}
              className={styles.station}
              aria-selected={index === active}
              aria-controls="media-stage"
              aria-label={category.title}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
            >
              <span className={styles.stationIcon}><MediaIcon kind={category.kind} /></span>
              <span className={styles.stationText}>
                <strong>{category.title}</strong>
                <small>{category.detail}</small>
              </span>
              {index === active && isPlaying && (
                <span
                  className={styles.progress}
                  onAnimationEnd={() => setActive((index + 1) % mediaCategories.length)}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
