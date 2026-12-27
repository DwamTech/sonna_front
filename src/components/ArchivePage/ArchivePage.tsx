import { toArabicDigits } from "@/lib/digits";
import styles from "./ArchivePage.module.css";

type ArchiveItem = { title: string; date?: string; type?: string };

export function ArchivePage({ eyebrow, title, intro, items }: { eyebrow: string; title: string; intro: string; items: readonly ArchiveItem[] }) {
  return <main className={styles.main}><div className={`${styles.hero} subpageHero`}><div className={styles.inner}><a href="/" className={styles.back}>الرئيسية / {title}</a><span className={styles.eyebrow}>{eyebrow}</span><h1>{title}</h1><p>{intro}</p></div></div><div className={styles.content}>{items.length ? <div className={styles.grid}>{items.map((item, index) => <article className={styles.card} key={item.title}><span className={styles.number}>{toArabicDigits(`0${index + 1}`)}</span><div>{(item.type || item.date) && <span className={styles.date}>{item.type ? `${item.type}${item.date ? " · " : ""}` : ""}{item.date}</span>}<h2>{item.title}</h2></div></article>)}</div> : <div className={styles.empty}><span>۞</span><h2>البيانات الصادرة</h2><p>لا يوجد بيانات صادرة حالياً</p></div>}</div></main>;
}
