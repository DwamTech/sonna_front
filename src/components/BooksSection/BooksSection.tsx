import { toArabicDigits } from "@/lib/digits";
import Image from "next/image";
import Link from "next/link";
import { bookItems } from "@/data/content";
import styles from "./BooksSection.module.css";

export function BooksSection() {
  return (
    <section className={styles.section} id="books" aria-labelledby="books-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div>
            <span className={styles.kicker}>٠٣ / مكتبة الإصدارات</span>
            <h2 id="books-title">كتب وإصدارات</h2>
            {/* <p>مختارات من مؤلفات الهيئة، بأغلفتها الأصلية ونسخها المتاحة للقراءة.</p> */}
          </div>
          <Link className={styles.allLink} href="/books">تصفح كل الإصدارات <span aria-hidden="true">←</span></Link>
        </div>

        <div className={styles.shelf}>
          {bookItems.slice(0, 4).map((book, index) => (
            <a className={styles.book} href={book.href} target="_blank" rel="noopener noreferrer" key={book.href}>
              <div className={styles.coverStage}>
                <span className={styles.bookIndex}>{toArabicDigits(`0${index + 1}`)}</span>
                <Image src={book.image} alt={`غلاف كتاب ${book.title}`} fill sizes="(max-width: 600px) 70vw, (max-width: 900px) 45vw, 25vw" />
              </div>
              <div className={styles.bookInfo}>
                <span>من إصدارات الهيئة</span>
                <h3>{book.title}</h3>
                <span className={styles.read}>قراءة الكتاب <span aria-hidden="true">←</span></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
