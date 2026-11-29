import Image from "next/image";
import Link from "next/link";
import { newsItems } from "@/data/content";
import styles from "./NewsArticleHero.module.css";

type Article = (typeof newsItems)[number];

export function NewsArticleHero({ article }: { article: Article }) {
  return (
    <header className={styles.hero}>
      <div className={styles.inner}>
        <nav className={styles.breadcrumb} aria-label="مسار الصفحة">
          <Link href="/">الرئيسية</Link><span aria-hidden="true">/</span>
          <Link href="/news">أخبار الهيئة</Link><span aria-hidden="true">/</span>
          <span aria-current="page">تفاصيل الخبر</span>
        </nav>
        <div className={styles.grid}>
          <div className={styles.content}>
            <span className={styles.category}><span className={styles.categoryLine} aria-hidden="true" />أخبار الهيئة</span>
            <h1>{article.title}</h1>
            <p className={styles.excerpt}>{article.excerpt}</p>
            <div className={styles.meta}>
              <span className={styles.metaItem}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18" /></svg>{article.date}</span>
              <span className={styles.metaItem}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>{article.location}</span>
            </div>
          </div>
          <div className={styles.visual}>
            <Image src={article.image} alt={article.title} fill priority sizes="(max-width: 800px) 100vw, 46vw" />
            <span className={styles.imageLabel}>من أخبار الهيئة <span aria-hidden="true">←</span></span>
          </div>
        </div>
      </div>
    </header>
  );
}
