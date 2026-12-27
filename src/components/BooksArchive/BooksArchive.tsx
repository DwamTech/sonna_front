import { toArabicDigits } from "@/lib/digits";
import Image from "next/image";
import Link from "next/link";
import { bookItems } from "@/data/content";
import styles from "./BooksArchive.module.css";

export function BooksArchive() {
  return (
    <main className={styles.main}>
      <header className={`${styles.intro} subpageHero`}>
        <div className={styles.inner}>
          <Link href="/" className={styles.breadcrumb}>الرئيسية <span aria-hidden="true">/</span> كتب وإصدارات</Link>
          <span className={styles.kicker}>مكتبة الإصدارات</span>
          <h1>كتب وإصدارات</h1>
          {/* <p>عناوين العالمية للسنة النبوية، بأغلفتها الأصلية ونسخ PDF المتاحة للقراءة.</p> */}
        </div>
      </header>

      <div className={styles.content}>
        <div className={styles.topline}><h2>جميع الإصدارات</h2><span>{toArabicDigits(bookItems.length)} إصدارًا</span></div>
        <div className={styles.grid}>
          {bookItems.map((book) => (
            <a className={styles.book} href={book.href} target="_blank" rel="noopener noreferrer" key={book.href}>
              <div className={styles.cover}><Image src={book.image} alt={`غلاف كتاب ${book.title}`} fill sizes="(max-width: 600px) 80vw, (max-width: 900px) 45vw, 25vw" /></div>
              <div className={styles.info}><h3>{book.title}</h3><span>قراءة الكتاب <span aria-hidden="true">←</span></span></div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
