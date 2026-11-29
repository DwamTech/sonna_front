import Link from "next/link";
import { fileItems } from "@/data/content";
import styles from "./FilesArchive.module.css";

export function FilesArchive() {
  return (
    <main className={styles.main}>
      <header className={`${styles.intro} subpageHero`}>
        <div className={styles.inner}>
          <Link href="/" className={styles.breadcrumb}>الرئيسية <span aria-hidden="true">/</span> ملفات وتقارير</Link>
          <span className={styles.kicker}>مكتبة الهيئة</span>
          <h1>ملفات وتقارير</h1>
          <p>الوثائق والدراسات والتقارير المنشورة في أرشيف الهيئة، متاحة هنا بصيغة PDF.</p>
        </div>
      </header>

      <div className={styles.content}>
        <div className={styles.topline}><h2>تصفح الملفات</h2><span>{fileItems.length} ملفًا</span></div>
        <div className={styles.grid}>
          {fileItems.map((file) => (
            <a className={styles.card} href={file.href} target="_blank" rel="noopener noreferrer" key={file.href}>
              <span className={styles.fileIcon} aria-hidden="true">PDF</span>
              <span className={styles.cardCopy}>
                <span className={styles.type}>{file.type} <span aria-hidden="true">/</span> {file.date}</span>
                <strong>{file.title}</strong>
                <small>{file.size}</small>
              </span>
              <span className={styles.arrow} aria-hidden="true">←</span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
