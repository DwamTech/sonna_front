import styles from "./ResearchSection.module.css";

export function ResearchSection() {
  return (
    <section className={styles.section} id="research" aria-labelledby="research-title">
      <div className={styles.inner}>
        <div className={styles.content}>
          <span className={styles.kicker}>٠٧ / المعرفة والبحث</span>
          <h2 id="research-title">الأبحاث</h2>
          <p>مساحة مخصّصة للمقالات والبحوث العلمية ضمن مجالات عمل الهيئة وخدمة السنة النبوية.</p>
          <div className={styles.category}><span className={styles.categoryLine} aria-hidden="true" />مقالات وبحوث</div>
        </div>
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.orbit} />
          <div className={styles.paperBack} />
          <div className={styles.paper}>
            <div className={styles.paperTop}><span>الهيئة العالمية للسنة النبوية</span><span>٠١</span></div>
            <div className={styles.paperTitle}>مقالات<br />وبحوث</div>
            <div className={styles.paperLines}><i /><i /><i /></div>
            <span className={styles.paperFoot}>علمٌ وأثر</span>
          </div>
        </div>
      </div>
    </section>
  );
}
