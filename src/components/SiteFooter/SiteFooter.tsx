import Image from "next/image";
import Link from "next/link";
import styles from "./SiteFooter.module.css";

const categories = [
  { label: "أخبار الهيئة", href: "/news" },
  { label: "بيانات صادرة", href: "/statements" },
  { label: "ملفات وتقارير", href: "/files" },
];

const pages = [
  { label: "أخبار الهيئة", href: "/news" },
  { label: "التعريف بالهيئة", href: "/about" },
];

function SocialIcon({ name }: { name: "youtube" | "instagram" | "twitter" | "facebook" }) {
  if (name === "youtube") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.58 7.19a2.7 2.7 0 0 0-1.9-1.91C18 4.82 12 4.82 12 4.82s-6 0-7.68.46a2.7 2.7 0 0 0-1.9 1.91A28 28 0 0 0 2 12a28 28 0 0 0 .42 4.81 2.7 2.7 0 0 0 1.9 1.91c1.68.46 7.68.46 7.68.46s6 0 7.68-.46a2.7 2.7 0 0 0 1.9-1.91A28 28 0 0 0 22 12a28 28 0 0 0-.42-4.81ZM10 15.54V8.46L16 12Z" /></svg>;
  if (name === "instagram") return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.6" cy="6.6" r=".8" fill="currentColor" stroke="none" /></svg>;
  if (name === "twitter") return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.95 4.57a10 10 0 0 1-2.82.78 4.96 4.96 0 0 0 2.16-2.73 9.9 9.9 0 0 1-3.13 1.19 4.93 4.93 0 0 0-8.38 4.48A13.94 13.94 0 0 1 1.64 3.16a4.92 4.92 0 0 0 1.52 6.56 4.9 4.9 0 0 1-2.23-.62v.06a4.93 4.93 0 0 0 3.95 4.83 4.94 4.94 0 0 1-2.23.08 4.93 4.93 0 0 0 4.61 3.42A9.89 9.89 0 0 1 0 19.54a13.93 13.93 0 0 0 7.55 2.21c9.06 0 14.01-7.5 14.01-14.01 0-.21 0-.42-.01-.63A10 10 0 0 0 24 4.59z" /></svg>;
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.7 21v-8.2h2.75l.42-3.2H13.7V7.55c0-.93.26-1.56 1.58-1.56H17V3.13A23 23 0 0 0 14.49 3C12 3 10.3 4.5 10.3 7.26V9.6H7.5v3.2h2.8V21Z" /></svg>;
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.brandTop}>
            <Image src="/images/logo.png" alt="شعار الهيئة العالمية للسنة النبوية" width={112} height={112} className={styles.logo} />
            <h2>الهيئة العالمية<br />للسنة النبوية</h2>
          </div>
          <p>هي هيئة إسلامية عالمية تنسيقية لدعم جهود الاعتصام بالكتاب والسنة ونصرة الصحابة وأهل البيت ورد الشبهات المثارة حولهم.</p>
        </div>
        <div className={styles.navigation}>
          <nav className={styles.column} aria-label="تصنيفات الموقع">
            <h2>تصنيفات</h2>
            {categories.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>
          <nav className={styles.column} aria-label="صفحات الموقع">
            <h2>صفحات</h2>
            {pages.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>
        </div>
        <div className={styles.contact}>
          <h2>تواصل معنا</h2>
          <ul className={styles.socials} aria-label="منصات التواصل الاجتماعي">
            {(["youtube", "instagram", "twitter", "facebook"] as const).map((name) => <li key={name} title={{ youtube: "يوتيوب", instagram: "إنستغرام", twitter: "تويتر", facebook: "فيسبوك" }[name]}><SocialIcon name={name} /><span className={styles.srOnly}>{{ youtube: "يوتيوب", instagram: "إنستغرام", twitter: "تويتر", facebook: "فيسبوك" }[name]}</span></li>)}
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <div className={styles.creditGroup}>
            <span className={styles.creditLabel}>تصميم وتطوير شركة</span>
            <a className={styles.creditLink} href="https://dwam-tech.com/" target="_blank" rel="noopener noreferrer" aria-label="زيارة موقع شركة دوام للتقنية">
              <Image src="/images/dwam-logo-transparent.png" alt="شعار دوام للتقنية" width={56} height={56} className={styles.creditImage} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
