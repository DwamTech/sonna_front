import Image from "next/image";
import Link from "next/link";
import { newsItems } from "@/data/content";
import styles from "./NewsSection.module.css";

export function NewsSection() {
  const [featured, ...remaining] = newsItems;

  return (
    <section className={styles.section} id="news" aria-labelledby="news-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div>
            <span className={styles.kicker}>01 / من أخبار الهيئة</span>
            <h2 id="news-title">أخبار الهيئة</h2>
          </div>
          <div className={styles.headingSide}>
            <Link className={styles.allLink} href="/news">كل الأخبار <span aria-hidden="true">←</span></Link>
          </div>
        </div>

        <div className={styles.stories}>
          <Link className={styles.featured} href={`/news/${featured.slug}`}>
            <div className={styles.featuredImage}>
              <Image src={featured.image} alt="" fill sizes="(max-width: 900px) 100vw, 35vw" />
              <span className={styles.imageTag}>أحدث الأخبار</span>
            </div>
            <div className={styles.featuredCopy}>
              <span className={styles.meta}>{featured.location} <span aria-hidden="true">/</span> {featured.date}</span>
              <h3>{featured.title}</h3>
              <p>{featured.excerpt}</p>
              <span className={styles.readMore}>اقرأ الخبر <span aria-hidden="true">←</span></span>
            </div>
          </Link>

          <div className={styles.grid}>
            {remaining.map((item) => (
              <Link className={styles.card} href={`/news/${item.slug}`} key={item.slug}>
                <div className={styles.cardImage}>
                  <Image src={item.image} alt="" fill sizes="(max-width: 900px) 35vw, 140px" />
                </div>
                <div className={styles.cardCopy}>
                  <span className={styles.meta}>{item.location} <span aria-hidden="true">/</span> {item.date}</span>
                  <h3>{item.title}</h3>
                  <span className={styles.cardArrow} aria-hidden="true">←</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
