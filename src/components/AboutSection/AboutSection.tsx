import Link from "next/link";
import { aboutDefinition } from "@/data/about";
import { AboutGoals } from "@/components/AboutGoals/AboutGoals";
import { AboutPolicy } from "@/components/AboutPolicy/AboutPolicy";
import { AboutStructure } from "@/components/AboutStructure/AboutStructure";
import styles from "./AboutSection.module.css";

export function AboutSection() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.inner}>
          <nav className={styles.breadcrumb} aria-label="مسار الصفحة"><Link href="/">الرئيسية</Link><span aria-hidden="true">/</span><span aria-current="page">التعريف بالهيئة</span></nav>
          <div className={styles.heroGrid}>
            <div className={styles.copy}>
              <span className={styles.kicker}>الهيئة العالمية للسنة النبوية</span>
              <h1 id="about-title">التعريف <span>بالهيئة</span></h1>
              <p>{aboutDefinition}</p>
            </div>
            <div className={styles.emblem} aria-hidden="true"><span className={styles.emblemInner}>السُّنّة<br /><small>النبوية</small></span></div>
          </div>
        </div>
      </section>
      <AboutGoals />
      <AboutPolicy />
      <AboutStructure />
    </>
  );
}
