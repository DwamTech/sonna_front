import type { CSSProperties, ReactNode } from "react";
import styles from "./MediaBackdrop.module.css";

/* أشكال الخلفية: لكل منبر تكوين كبير خلف الجهاز ورمزان على الجانبين */

export type BackdropKind = "tv" | "radio" | "magazine" | "web" | "social";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties;

function sparkle(x: number, y: number, size: number) {
  return `M${x} ${y - size}Q${x} ${y} ${x + size} ${y}Q${x} ${y} ${x} ${y + size}Q${x} ${y} ${x - size} ${y}Q${x} ${y} ${x} ${y - size}Z`;
}

/* ---------- الفضائيات: مدارات وقمر صناعي وطبق استقبال ---------- */
const tvHalo = (
  <>
    {[
      { rx: 560, ry: 175, angle: -11, time: 11 },
      { rx: 470, ry: 235, angle: 13, time: 15 },
      { rx: 390, ry: 278, angle: -3, time: 19 },
    ].map((orbit) => (
      <g key={orbit.rx} transform={`rotate(${orbit.angle} 600 300)`}>
        <ellipse cx="600" cy="300" rx={orbit.rx} ry={orbit.ry} />
        <ellipse className={styles.traveller} cx="600" cy="300" rx={orbit.rx} ry={orbit.ry} pathLength={100} style={{ animationDuration: `${orbit.time}s` }} />
      </g>
    ))}
    {[[150, 90, 16], [310, 520, 10], [900, 60, 12], [1085, 470, 18], [250, 300, 8], [970, 250, 9]].map(([x, y, size], index) => (
      <path key={x} className={styles.twinkle} style={delay(index * -0.7)} d={sparkle(x, y, size)} />
    ))}
  </>
);

const satellite = (
  <g transform="rotate(-24 100 92)">
    <rect x="78" y="68" width="44" height="50" rx="8" className={styles.solid} />
    <path d="M78 93H66M122 93h12" />
    {[10, 134].map((x) => (
      <g key={x}>
        <rect x={x} y="74" width="56" height="38" rx="3" className={styles.tint} />
        <path d={`M${x + 19} 74v38M${x + 37} 74v38M${x} 93h56`} />
      </g>
    ))}
    <path d="M100 118v14M82 146q18-28 36 0Z" />
    <path className={styles.pulse} d="M84 162q16 12 32 0" />
    <path className={styles.pulse} style={delay(0.4)} d="M72 174q28 22 56 0" />
  </g>
);

const dish = (
  <>
    <path className={styles.tint} d="M38 58c-12 46 20 92 72 96 22 2 40-6 50-16Z" />
    <path d="M99 98 140 60M84 150 68 186M112 154l18 32M48 188h104" />
    <circle cx="144" cy="56" r="8" className={styles.gold} />
    <path className={styles.pulse} d="M150 34c16 2 28 14 30 30" />
    <path className={styles.pulse} style={delay(0.4)} d="M154 14c28 4 46 22 48 46" />
  </>
);

/* ---------- الإذاعة: أقواس بث وبرج إرسال وميكروفون ---------- */
const radioHalo = (
  <>
    {[380, 450, 520].map((radius, index) => {
      const x = Math.round(radius * 0.84);
      const y = Math.round(radius * 0.54);
      return (
        <g key={radius} className={styles.pulse} style={delay(index * 0.35)}>
          <path d={`M${600 + x} ${300 - y}A${radius} ${radius} 0 0 1 ${600 + x} ${300 + y}`} />
          <path d={`M${600 - x} ${300 - y}A${radius} ${radius} 0 0 0 ${600 - x} ${300 + y}`} />
        </g>
      );
    })}
  </>
);

const tower = (
  <>
    <path d="M100 62 62 188M100 62l38 126M50 188h100M72 156h56M82 122h36M91 90h18M72 156l46-34M128 156l-46-34M82 122l27-32M118 122 91 90" />
    <circle cx="100" cy="52" r="9" className={styles.gold} />
    <path className={styles.pulse} d="M76 32q-12 20 0 40M124 32q12 20 0 40" />
    <path className={styles.pulse} style={delay(0.4)} d="M58 18q-22 34 0 68M142 18q22 34 0 68" />
  </>
);

const microphone = (
  <>
    <rect x="70" y="18" width="60" height="104" rx="30" className={styles.tint} />
    <path d="M70 50h20M70 68h20M70 86h20M110 50h20M110 68h20M110 86h20" />
    <path d="M52 86v8c0 26 22 48 48 48s48-22 48-48v-8M100 142v36M66 182h68" />
    <circle cx="100" cy="36" r="4" className={styles.gold} />
  </>
);

/* ---------- المجلات: نجمة إسلامية ثمانية وكتاب مفتوح وقلم ---------- */
const eightStar = (cx: number, cy: number, half: number) => (
  <>
    <rect x={cx - half} y={cy - half} width={half * 2} height={half * 2} />
    <rect x={cx - half} y={cy - half} width={half * 2} height={half * 2} transform={`rotate(45 ${cx} ${cy})`} />
  </>
);

const magazineHalo = (
  <>
    {[[140, 130, 46], [1070, 150, 34], [190, 480, 30], [1020, 470, 52]].map(([x, y, half]) => (
      <g key={x} transform={`translate(${x} ${y})`}>
        <g className={styles.spinSelf}>{eightStar(0, 0, half)}</g>
      </g>
    ))}
  </>
);

const openBook = (
  <>
    <path className={styles.tint} d="M100 62C76 44 46 42 14 52v104c32-10 62-8 86 10 24-18 54-20 86-10V52c-32-10-62-8-86 10Z" />
    <path d="M100 62v104M32 76c18-4 34-2 50 6M32 98c18-4 34-2 50 6M32 120c18-4 34-2 50 6M168 76c-18-4-34-2-50 6M168 98c-18-4-34-2-50 6M168 120c-18-4-34-2-50 6" />
    <path className={styles.gold} d="M128 54v44l9-9 9 9V49Z" />
  </>
);

const pageAndPen = (
  <>
    <rect x="30" y="34" width="104" height="142" rx="8" className={styles.tint} transform="rotate(-9 82 105)" />
    <path d="M52 72l62-10M55 92l62-10M58 112l62-10M61 132l40-6" />
    <path d="m178 24-58 92-10 34 26-24 58-92q-4-14-16-10Z" className={styles.solid} />
    <path className={styles.gold} d="m110 150 10-34 16 10Z" />
  </>
);

/* ---------- المواقع: كرة أرضية دوّارة ومؤشر ونافذة ---------- */
const webHalo = (
  <>
    <circle cx="600" cy="300" r="405" />
    {[0, 1, 2, 3].map((index) => (
      <ellipse key={index} className={styles.meridian} style={delay(index * -2.5)} cx="600" cy="300" rx="405" ry="405" />
    ))}
    <path d="M195 300h810M249 98h702M249 502h702" />
    <g transform="rotate(-14 600 300)">
      <ellipse cx="600" cy="300" rx="570" ry="165" strokeDasharray="2 10" />
      <ellipse className={styles.traveller} cx="600" cy="300" rx="570" ry="165" pathLength={100} style={{ animationDuration: "13s" }} />
    </g>
  </>
);

const pointer = (
  <>
    <circle className={styles.ripple} cx="76" cy="66" r="34" />
    <circle className={styles.ripple} style={delay(1.2)} cx="76" cy="66" r="34" />
    <path className={styles.solid} d="M76 66v100l26-24 20 42 24-11-20-41 36-3Z" />
  </>
);

const codeWindow = (
  <>
    <rect x="16" y="36" width="168" height="128" rx="16" className={styles.tint} />
    <path d="M16 66h168M34 51h1M48 51h1M62 51h1" />
    <path d="m70 94-24 22 24 22M130 94l24 22-24 22" />
    <path className={styles.gold} d="m114 88-28 56h8l28-56Z" />
  </>
);

/* ---------- التواصل: شبكة مترابطة وفقاعات حوار وطائرة ورقية ---------- */
const nodes = [[90, 120], [250, 60], [320, 250], [130, 420], [300, 540], [900, 70], [1110, 150], [880, 300], [1060, 430], [870, 540]] as const;
const links = [[0, 1], [0, 2], [1, 2], [2, 3], [3, 4], [2, 4], [5, 6], [5, 7], [6, 7], [7, 8], [8, 9], [7, 9], [1, 5], [4, 9]] as const;

const socialHalo = (
  <>
    {links.map(([from, to]) => (
      <path key={`${from}-${to}`} className={styles.dashes} d={`M${nodes[from][0]} ${nodes[from][1]}L${nodes[to][0]} ${nodes[to][1]}`} />
    ))}
    {nodes.map(([x, y], index) => (
      <g key={x} className={styles.node} style={delay(index * -0.45)}>
        <circle cx={x} cy={y} r="17" />
        <circle cx={x} cy={y} r="6" className={styles.gold} />
      </g>
    ))}
  </>
);

const chat = (
  <>
    <path className={styles.tint} d="M18 34h112a14 14 0 0 1 14 14v52a14 14 0 0 1-14 14H64l-32 26v-26H18A14 14 0 0 1 4 100V48a14 14 0 0 1 14-14Z" />
    <path d="M30 62h88M30 86h60" />
    <path className={styles.solid} d="M104 126h72a14 14 0 0 1 14 14v22a14 14 0 0 1-14 14h-6v18l-24-18h-42a14 14 0 0 1-14-14v-22a14 14 0 0 1 14-14Z" />
    <circle cx="116" cy="151" r="4" className={styles.gold} />
    <circle cx="140" cy="151" r="4" className={styles.gold} />
    <circle cx="164" cy="151" r="4" className={styles.gold} />
  </>
);

const paperPlane = (
  <>
    <path className={styles.tint} d="m188 24-126 52 46 24 14 50Z" />
    <path d="m188 24-80 76M122 150l20-32" />
    <path className={styles.dashes} d="M100 122C76 150 40 132 46 160s-18 30-36 26" />
  </>
);

const backdrops: { kind: BackdropKind; halo: ReactNode; start: ReactNode; end: ReactNode }[] = [
  { kind: "tv", halo: tvHalo, start: satellite, end: dish },
  { kind: "radio", halo: radioHalo, start: tower, end: microphone },
  { kind: "magazine", halo: magazineHalo, start: openBook, end: pageAndPen },
  { kind: "web", halo: webHalo, start: pointer, end: codeWindow },
  { kind: "social", halo: socialHalo, start: chat, end: paperPlane },
];

export function MediaBackdrop({ kind }: { kind: BackdropKind }) {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      {backdrops.map((backdrop) => (
        <div key={backdrop.kind} className={`${styles.layer} ${backdrop.kind === kind ? styles.on : ""}`}>
          <svg className={styles.halo} viewBox="0 0 1200 600">{backdrop.halo}</svg>
          <svg className={`${styles.motif} ${styles.start}`} viewBox="0 0 200 200">{backdrop.start}</svg>
          <svg className={`${styles.motif} ${styles.end}`} viewBox="0 0 200 200">{backdrop.end}</svg>
        </div>
      ))}
    </div>
  );
}
