"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { memberItems } from "@/data/content";
import styles from "./MembersCarousel.module.css";

export function MembersCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const touchTimeoutRef = useRef<number | undefined>(undefined);
  const [position, setPosition] = useState({ active: 0, progress: 0, atStart: true, atEnd: false });
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTouching, setIsTouching] = useState(false);

  const updatePosition = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const distance = Math.max(0, track.scrollWidth - track.clientWidth);
    const traveled = Math.min(distance, Math.abs(track.scrollLeft));
    const trackRight = track.getBoundingClientRect().right;
    let active = 0;
    let nearest = Infinity;
    Array.from(track.children).forEach((slide, index) => {
      const gap = Math.abs(slide.getBoundingClientRect().right - trackRight);
      if (gap < nearest) { nearest = gap; active = index; }
    });
    setPosition({ active, progress: distance ? traveled / distance : 1, atStart: traveled < 2, atEnd: distance - traveled < 2 });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updatePosition();
    track.addEventListener("scroll", updatePosition, { passive: true });
    const observer = new ResizeObserver(updatePosition);
    observer.observe(track);
    return () => { track.removeEventListener("scroll", updatePosition); observer.disconnect(); };
  }, [updatePosition]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setIsPlaying(false);
    return () => window.clearTimeout(touchTimeoutRef.current);
  }, []);

  useEffect(() => {
    if (!isPlaying || isHovered || isFocused || isTouching) return;
    const timer = window.setInterval(() => {
      const track = trackRef.current;
      const first = track?.firstElementChild as HTMLElement | null;
      if (!track || !first) return;
      const distance = track.scrollWidth - track.clientWidth;
      if (distance - Math.abs(track.scrollLeft) < 2) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        track.scrollBy({ left: -(first.getBoundingClientRect().width + gap), behavior: "smooth" });
      }
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, isFocused, isTouching]);

  function finishTouch() {
    window.clearTimeout(touchTimeoutRef.current);
    touchTimeoutRef.current = window.setTimeout(() => setIsTouching(false), 3000);
  }

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: direction * -(first.getBoundingClientRect().width + gap), behavior: "smooth" });
  }

  return (
    <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label="شعارات المنظمات الأعضاء" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} onFocusCapture={() => setIsFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false); }}>
      <div className={styles.track} ref={trackRef} onTouchStart={() => { window.clearTimeout(touchTimeoutRef.current); setIsTouching(true); }} onTouchEnd={finishTouch} onTouchCancel={finishTouch}>
        {memberItems.map((member, index) => (
          <div className={styles.slide} key={member.image} role="group" aria-roledescription="slide" aria-label={`${index + 1} من ${memberItems.length}`}>
            <article className={styles.card}>
              <span className={styles.index} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className={styles.logo}><Image src={member.image} alt={`شعار ${member.name}`} fill sizes="(max-width: 650px) 80vw, (max-width: 900px) 55vw, 34vw" /></div>
              <div className={styles.caption}><span>من المنظمات الأعضاء</span><h3>{member.name}</h3></div>
            </article>
          </div>
        ))}
      </div>
      <div className={styles.controls}>
        <div className={styles.buttons}>
          <button type="button" onClick={() => move(-1)} disabled={position.atStart} aria-label="المنظمة السابقة">→</button>
          <button type="button" onClick={() => move(1)} disabled={position.atEnd} aria-label="المنظمة التالية">←</button>
          <button type="button" className={styles.playButton} onClick={() => setIsPlaying((value) => !value)} aria-label={isPlaying ? "إيقاف الحركة التلقائية" : "تشغيل الحركة التلقائية"} aria-pressed={!isPlaying}><span aria-hidden="true">{isPlaying ? "Ⅱ" : "▶"}</span></button>
        </div>
        <div className={styles.progressArea} aria-label={`العنصر ${position.active + 1} من ${memberItems.length}`}>
          <span>{String(position.active + 1).padStart(2, "0")}</span>
          <div className={styles.progress}><span style={{ width: `${Math.max(12, position.progress * 100)}%` }} /></div>
          <span>{String(memberItems.length).padStart(2, "0")}</span>
        </div>
      </div>
    </div>
  );
}
