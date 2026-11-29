import Image from "next/image";
import Link from "next/link";
import { newsItems } from "@/data/content";
import styles from "./NewsArchive.module.css";

export function NewsArchive() {
  return (
    <main className={styles.main}>
      <header className={`${styles.intro} subpageHero`}>
        <div className={styles.inner}>
          <Link href="/" className={styles.breadcrumb}>الرئيسية <span aria-hidden="true">/</span> أخبار الهيئة</Link>
          <span className={styles.kicker}>أرشيف الهيئة</span>
          <h1>أخبار الهيئة</h1>
          <p>أخبار الأنشطة والمبادرات المنشورة في أرشيف الهيئة العالمية للسنة النبوية.</p>
        </div>
      </header>
      <div className={styles.content}>
        <div className={styles.topline}><h2>جميع الأخبار</h2><span>04 أخبار</span></div>
        <div className={styles.grid}>
          {newsItems.map((item) => (
            <Link className={styles.card} href={`/news/${item.slug}`} key={item.slug}>
              <div className={styles.image}><Image src={item.image} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" /></div>
              <div className={styles.copy}>
                <span className={styles.meta}>{item.location} <span aria-hidden="true">/</span> {item.date}</span>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <span className={styles.readMore}>تفاصيل الخبر <span aria-hidden="true">←</span></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
