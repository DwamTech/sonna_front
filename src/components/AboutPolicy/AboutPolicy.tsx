import { toArabicDigits } from "@/lib/digits";
import { aboutPolicies } from "@/data/about";
import styles from "./AboutPolicy.module.css";

export function AboutPolicy() {
  return (
    <section className={styles.section} aria-labelledby="policy-title">
      <div className={styles.inner}>
        <div className={styles.heading}><span className={styles.kicker}>٠٢ / أسس العمل</span><h2 id="policy-title">سياستنا</h2><p>المبادئ التي تضبط عمل الهيئة وعلاقتها بالمجتمعات والجهات المتعاونة.</p></div>
        <ol className={styles.list}>{aboutPolicies.map((policy, index) => <li key={policy}><span className={styles.number}>{toArabicDigits(String(index + 1).padStart(2, "0"))}</span><p>{policy}</p></li>)}</ol>
      </div>
    </section>
  );
}
