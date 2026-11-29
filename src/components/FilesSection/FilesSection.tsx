import Link from "next/link";
import { fileItems } from "@/data/content";
import styles from "./FilesSection.module.css";

export function FilesSection() {
  return (
    <section className={styles.section} id="files" aria-labelledby="files-title">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <span className={styles.kicker}>02 / مكتبة الهيئة</span>
          <h2 id="files-title"><span>ملفات</span><span>وتقارير</span></h2>
          {/* <div className={styles.count}>
            <strong>{fileItems.length.toString().padStart(2, "0")}</strong>
            <span>ملفًا في الأرشيف</span>
          </div> */}
          <Link className={styles.allLink} href="/files">استكشف المكتبة <span aria-hidden="true">←</span></Link>
        </div>

        <div className={styles.grid}>
          {fileItems.slice(0, 4).map((file, index) => (
            <a className={styles.card} href={file.href} target="_blank" rel="noopener noreferrer" key={file.href}>
              <div className={styles.cardTop}>
                <span className={styles.fileIcon} aria-hidden="true">PDF</span>
                <span className={styles.index}>0{index + 1}</span>
              </div>
              <div className={styles.cardBody}>
                <span className={styles.meta}>{file.type} <span aria-hidden="true">/</span> {file.date}</span>
                <h3>{file.title}</h3>
              </div>
              <div className={styles.cardBottom}>
                <span>{file.size}</span>
                <span className={styles.open}>فتح الملف <span aria-hidden="true">←</span></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
