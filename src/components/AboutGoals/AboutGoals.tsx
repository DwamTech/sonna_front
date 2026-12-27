import { toArabicDigits } from "@/lib/digits";
import { aboutGoals } from "@/data/about";
import styles from "./AboutGoals.module.css";

export function AboutGoals() {
  return (
    <section className={styles.section} aria-labelledby="goals-title">
      <div className={styles.inner}>
        <div className={styles.heading}><span className={styles.kicker}>٠١ / ما نسعى إليه</span><h2 id="goals-title">أهدافنا</h2><p>ثمانية أهداف تحدد مجالات عمل الهيئة ورسالتها.</p></div>
        <ol className={styles.grid}>{aboutGoals.map((goal, index) => <li className={styles.card} key={goal}><span className={styles.number}>{toArabicDigits(String(index + 1).padStart(2, "0"))}</span><p>{goal}</p></li>)}</ol>
      </div>
    </section>
  );
}
