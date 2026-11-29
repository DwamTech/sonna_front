"use client";

import { useEffect, useRef } from "react";
import styles from "./FoundationHero.module.css";

export function FoundationHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (preference.matches) {
        videoRef.current?.pause();
      } else {
        void videoRef.current?.play().catch(() => {
          // The poster stays visible when the browser blocks autoplay.
        });
      }
    };

    syncPlayback();
    preference.addEventListener("change", syncPlayback);
    return () => preference.removeEventListener("change", syncPlayback);
  }, []);

  return (
    <section className={styles.hero} id="top" aria-labelledby="hero-title">
      <div className={styles.videoPanel} aria-hidden="true">
        <video
          ref={videoRef}
          className={styles.video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/madina-poster.jpg"
          tabIndex={-1}
        >
          <source src="/images/madina-hero.mp4" type="video/mp4" />
        </video>
        <div className={styles.videoFade} />
        <div className={styles.videoCaption}>
          <span>مشاهد من المدينة المنورة</span>
          <strong>المسجد النبوي الشريف</strong>
        </div>
      </div>

      <div className={styles.ornament} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span aria-hidden="true" />
            الهيئة العالمية للسنة النبوية
          </div>

          <h1 id="hero-title">
            السنّة النبوية
            <span>جهودٌ تتلاقى لخدمتها</span>
          </h1>

          <p>
            هيئة إسلامية عالمية تنسيقية، تدعم جهود الاعتصام بالكتاب والسنة،
            ونصرة الصحابة وأهل البيت، ورد الشبهات المثارة حولهم.
          </p>

          <div className={styles.actions}>
            <a className={styles.primary} href="/about">التعريف بالهيئة</a>
            <a className={styles.secondary} href="/news">أخبار الهيئة</a>
          </div>
        </div>

        <div className={styles.footerNote}>
          <span>الاعتصام بالكتاب والسنة</span>
          <span>نصرة الصحابة وأهل البيت</span>
          <span>رد الشبهات</span>
        </div>
      </div>
    </section>
  );
}
