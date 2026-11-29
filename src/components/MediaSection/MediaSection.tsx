import styles from "./MediaSection.module.css";

const mediaCategories = [
  { title: "قنوات فضائية", detail: "البث المرئي", kind: "tv" },
  { title: "إذاعات راديو", detail: "البث الصوتي", kind: "radio" },
  { title: "مجلات ودوريات", detail: "النشر الدوري", kind: "magazine" },
  { title: "مواقع إلكترونية", detail: "الحضور الرقمي", kind: "web" },
  { title: "تواصل اجتماعي", detail: "المنصات الاجتماعية", kind: "social" },
] as const;

function MediaIcon({ kind }: { kind: (typeof mediaCategories)[number]["kind"] }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" {...common}>
      {kind === "tv" && <><path d="m21 5 11 11L43 5" /><circle cx="21" cy="5" r="1.5" /><circle cx="43" cy="5" r="1.5" /><rect x="8" y="16" width="48" height="32" rx="5" /><path d="M25 54h14M32 48v6" /></>}
      {kind === "radio" && <><rect x="9" y="23" width="46" height="28" rx="5" /><path d="m14 23 30-12M17 32h17M17 38h11M17 44h8" /><circle cx="43" cy="38" r="7" /></>}
      {kind === "magazine" && <><path d="M12 13h31a7 7 0 0 1 7 7v32H19a7 7 0 0 1-7-7V13Z" /><path d="M20 13v33a6 6 0 0 0 6 6M27 23h16M27 30h16M27 37h11" /></>}
      {kind === "web" && <><rect x="8" y="11" width="48" height="42" rx="5" /><path d="M8 22h48M17 17h1M23 17h1" /><circle cx="32" cy="37" r="10" /><path d="M22 37h20M32 27c-5 5-5 15 0 20M32 27c5 5 5 15 0 20" /></>}
      {kind === "social" && <><circle cx="16" cy="32" r="6" /><circle cx="48" cy="19" r="6" /><circle cx="48" cy="45" r="6" /><path d="m21 29 22-8M21 35l22 8" /></>}
    </svg>
  );
}

export function MediaSection() {
  return (
    <section className={styles.section} id="media" aria-labelledby="media-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div>
            <span className={styles.kicker}>08 / الحضور الإعلامي</span>
            <h2 id="media-title">إعلامية <span>الهيئة</span></h2>
          </div>
        </div>
        <div className={styles.grid}>
          {mediaCategories.map((category, index) => (
            <article className={`${styles.card} ${index === 0 ? styles.featured : ""}`} key={category.title}>
              <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
              <span className={styles.icon}><MediaIcon kind={category.kind} /></span>
              <div className={styles.cardText}><span>{category.detail}</span><h3>{category.title}</h3></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
