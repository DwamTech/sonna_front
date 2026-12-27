import { toArabicDigits } from "@/lib/digits";
import { memberItems } from "@/data/content";
import { MembersCarousel } from "@/components/MembersCarousel/MembersCarousel";
import { MembersDecor } from "./MembersDecor";
import styles from "./MembersShowcase.module.css";

export function MembersShowcase() {
  return (
    <section className={styles.section} id="members" aria-labelledby="members-title">
      <MembersDecor />
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div className={styles.intro}>
            <span className={styles.kicker}>٠٥ / شبكة الهيئة</span>
            <h2 id="members-title">المنظمات <span>الأعضاء</span></h2>
            <p>جهات يجمعها الاهتمام بخدمة السنة النبوية، نتعرّف إليها من خلال شعاراتها.</p>
          </div>
          <div className={styles.headingAside} aria-label={`${toArabicDigits(memberItems.length)} منظمات أعضاء`}>
            <strong>{toArabicDigits(memberItems.length)}</strong>
            <span>منظمات<br />أعضاء</span>
          </div>
        </div>
        <MembersCarousel />
      </div>
    </section>
  );
}
