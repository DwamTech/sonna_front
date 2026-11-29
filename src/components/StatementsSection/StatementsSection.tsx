import styles from "./StatementsSection.module.css";

export function StatementsSection() {
  return <section className={styles.section} id="statements" aria-labelledby="statements-title"><div className={styles.inner}><div className={styles.symbol} aria-hidden="true">“</div><div><span className={styles.kicker}>07 / بيانات صادرة</span><h2 id="statements-title">البيانات الرسمية</h2><p>تُعرض هنا البيانات الصادرة عن الهيئة ضمن تصميم مستقل وواضح، بعد مراجعة عناوينها ونصوصها من الأرشيف.</p></div></div></section>;
}
