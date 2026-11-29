import styles from "./StatsSection.module.css";

const stats = [
  { label: "الإصدارات", value: 43 },
  { label: "الإعلام", value: 22 },
  { label: "المنظمات", value: 29 },
] as const;

export function StatsSection() {
  return (
    <section className={styles.section} id="statistics" aria-labelledby="statistics-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <span className={styles.kicker}>06 / الهيئة في أرقام</span>
          <h2 id="statistics-title">إحصائيات <span>الهيئة</span></h2>
          <span className={styles.headingLine} aria-hidden="true" />
        </div>
        <div className={styles.stats}>
          {stats.map((stat, index) => (
            <div className={styles.stat} key={stat.label}>
              <span className={styles.index} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <strong className={styles.value}>{stat.value}</strong>
              <h3>{stat.label}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
