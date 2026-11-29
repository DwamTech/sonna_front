import Link from "next/link";
import { memberItems } from "@/data/content";
import { MemberCard } from "@/components/MemberCard/MemberCard";
import styles from "./MembersSection.module.css";

export function MembersSection() {
  return (
    <section className={styles.section} id="members" aria-labelledby="members-title">
      <header className={`${styles.hero} subpageHero`}>
        <div className={styles.inner}>
          <Link href="/" className={styles.breadcrumb}>الرئيسية <span aria-hidden="true">/</span> المنظمات الأعضاء</Link>
          <span className={styles.kicker}>شبكة الهيئة</span>
          <h1 id="members-title">المنظمات الأعضاء</h1>
          <p>شعارات الجهات الأعضاء المنشورة على موقع الهيئة العالمية للسنة النبوية.</p>
        </div>
      </header>
      <div className={styles.content}>
        <div className={styles.topline}><h2>الجهات الأعضاء</h2><span>{memberItems.length} جهات</span></div>
        <div className={styles.grid}>{memberItems.map((member, index) => <MemberCard key={member.image} {...member} index={index} />)}</div>
      </div>
    </section>
  );
}
