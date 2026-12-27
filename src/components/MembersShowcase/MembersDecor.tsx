import type { CSSProperties } from "react";
import styles from "./MembersShowcase.module.css";

/* عناصر زخرفية ثابتة موزعة حول المحتوى: نجوم ثمانية ودوائر متداخلة */

/* مواضع النجوم الصغيرة: من الأعلى، من اليمين، والمقاس */
const stars = [
  { top: "13%", right: "34%", size: 22 },
  { top: "9%", right: "56%", size: 11 },
  { top: "24%", right: "68%", size: 30 },
  { top: "44%", right: "3%", size: 26 },
  { top: "82%", right: "17%", size: 15 },
  { top: "86%", right: "73%", size: 20 },
  { top: "58%", right: "95%", size: 13 },
] as const;

function EightStar({ className, style }: { className: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="-50 -50 100 100">
      <rect x="-30" y="-30" width="60" height="60" />
      <rect x="-30" y="-30" width="60" height="60" transform="rotate(45)" />
    </svg>
  );
}

export function MembersDecor() {
  return (
    <div className={styles.decor} aria-hidden="true">
      <span className={styles.pattern} />

      {/* نجمة كبيرة متداخلة تطل من الركن */}
      <svg className={styles.rosette} viewBox="-100 -100 200 200">
        {[64, 48].map((half) => (
          <g key={half}>
            <rect x={-half} y={-half} width={half * 2} height={half * 2} />
            <rect x={-half} y={-half} width={half * 2} height={half * 2} transform="rotate(45)" />
          </g>
        ))}
        <circle r="96" strokeDasharray="2 6" />
        <circle r="30" />
      </svg>

      <svg className={styles.rings} viewBox="-100 -100 200 200">
        <circle r="98" />
        <circle r="76" />
        <circle r="54" strokeDasharray="2 6" />
      </svg>

      {stars.map((star) => (
        <EightStar key={`${star.top}-${star.right}`} className={styles.star} style={{ top: star.top, right: star.right, width: star.size }} />
      ))}
    </div>
  );
}
