import Link from "next/link";
import { memberItems } from "@/data/content";
import { MembersCarousel } from "@/components/MembersCarousel/MembersCarousel";
import styles from "./MembersShowcase.module.css";

export function MembersShowcase() {
  return (
    <section className={styles.section} id="members" aria-labelledby="members-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div className={styles.intro}>
            <span className={styles.kicker}>05 / شبكة الهيئة</span>
            <h2 id="members-title">المنظمات <span>الأعضاء</span></h2>
            <p>جهات يجمعها الاهتمام بخدمة السنة النبوية، نتعرّف إليها من خلال شعاراتها.</p>
          </div>
          <div className={styles.headingAside} aria-label={`${memberItems.length} منظمات أعضاء`}>
            <strong>{String(memberItems.length).padStart(2, "0")}</strong>
            <span>منظمات<br />أعضاء</span>
          </div>
        </div>
        <MembersCarousel />
        <div className={styles.bottom}>
          {/* <span className={styles.note}>شعارات الجهات كما وردت في موقع الهيئة</span> */}
          {/* <Link className={styles.more} href="/members">استعرض جميع المنظمات <span aria-hidden="true">←</span></Link> */}
        </div>
      </div>
    </section>
  );
}
