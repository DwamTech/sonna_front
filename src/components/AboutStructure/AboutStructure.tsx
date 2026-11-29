import styles from "./AboutStructure.module.css";

const branches = [
  { title: "الأمين العام", teams: ["لجنة الدراسات والبحوث", "لجنة النشاط", "لجنة التخطيط والمتابعة"] },
  { title: "الأمين العام المساعد", teams: ["الإدارة المالية", "اللجنة الإعلامية", "لجنة تنمية الموارد والعلاقات العامة"] },
] as const;

export function AboutStructure() {
  return (
    <section className={styles.section} aria-labelledby="structure-title">
      <div className={styles.inner}>
        <div className={styles.heading}><span className={styles.kicker}>03 / التنظيم الإداري</span><h2 id="structure-title">الهيكل الإداري</h2></div>
        <div className={styles.chart}>
          <div className={styles.chair}>رئيس مجلس الأمناء</div>
          <div className={styles.vice}>نائب الرئيس</div>
          <div className={styles.branches}>{branches.map((branch) => <div className={styles.branch} key={branch.title}><h3>{branch.title}</h3><ul>{branch.teams.map((team) => <li key={team}>{team}</li>)}</ul></div>)}</div>
        </div>
      </div>
    </section>
  );
}
