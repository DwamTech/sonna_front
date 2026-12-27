import { toArabicDigits } from "@/lib/digits";
import Image from "next/image";
import styles from "./MemberCard.module.css";

export function MemberCard({ name, image, index }: { name: string; image: string; index: number }) {
  return (
    <article className={styles.card}>
      <div className={styles.logoArea}>
        <Image src={image} alt={`شعار ${name}`} fill sizes="(max-width: 520px) 84vw, (max-width: 850px) 42vw, 26vw" />
      </div>
      <div className={styles.caption}>
        <div><span>من المنظمات الأعضاء</span><h3>{name}</h3></div>
        <span className={styles.number} aria-hidden="true">{toArabicDigits(String(index + 1).padStart(2, "0"))}</span>
      </div>
    </article>
  );
}
