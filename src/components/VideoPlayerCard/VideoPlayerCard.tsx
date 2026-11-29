"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./VideoPlayerCard.module.css";

type Video = {
  id: number;
  title: string;
  youtubeId: string;
  series: string;
  image: string;
  date: string;
};

export function VideoPlayerCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className={styles.card}>
      <div className={styles.stage}>
        <div className={styles.monitor}>
          <div className={styles.display}>
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button className={styles.preview} type="button" onClick={() => setPlaying(true)} aria-label={`تشغيل فيديو: ${video.title}`}>
              <Image src={video.image} alt="" fill sizes="(max-width: 650px) 90vw, (max-width: 1000px) 45vw, 390px" />
              <span className={styles.shade} />
              <span className={styles.play} aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10-6.5z" /></svg></span>
              <span className={styles.watch}>شاهد الآن</span>
            </button>
          )}
          </div>
          <div className={styles.monitorBar}><span className={styles.monitorMark} aria-hidden="true" /><span>الهيئة العالمية للسنة النبوية</span><span className={styles.light} aria-hidden="true" /></div>
        </div>
        <div className={styles.stand} aria-hidden="true" />
        <div className={styles.base} aria-hidden="true" />
      </div>
      <div className={styles.details}>
        <span className={styles.series}>{video.series}</span>
        <h3>{video.title}</h3>
        <div className={styles.meta}><span>{video.date}</span><span aria-hidden="true" className={styles.line} /><a href={`https://www.youtube.com/watch?v=${video.youtubeId}`} target="_blank" rel="noopener noreferrer">مشاهدة على يوتيوب <span aria-hidden="true">↗</span></a></div>
      </div>
    </article>
  );
}
