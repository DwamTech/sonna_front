"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./SiteHeader.module.css";

const navigation = [
  { label: "الرئيسية", href: "/", icon: "home" },
  { label: "التعريف بالهيئة", href: "/about", icon: "building" },
  { label: "المنظمات الأعضاء", href: "/members", icon: "members" },
  { label: "أخبار الهيئة", href: "/news", icon: "news" },
  { label: "ملفات وتقارير", href: "/files", icon: "files" },
  { label: "كتب وإصدارات", href: "/books", icon: "books" },
  { label: "مرئيات", href: "/videos", icon: "videos" },
  { label: "بيانات صادرة", href: "/statements", icon: "statements" },
] as const;

function NavIcon({ name }: { name: (typeof navigation)[number]["icon"] }) {
  return (
    <svg className={styles.navIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "home" && <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10Z" /><path d="M9 21v-7h6v7" /></>}
      {name === "building" && <><path d="M4 21V7l8-4 8 4v14M2 21h20M8 10h1m6 0h1M8 14h1m6 0h1M10 21v-4h4v4" /></>}
      {name === "members" && <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2H3ZM17 5a3 3 0 0 1 0 6m4 9v-2a6 6 0 0 0-4-5.66" /></>}
      {name === "news" && <><path d="M4 4h13v16H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM17 8h3a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2h-2" /><path d="M7 8h7M7 12h7M7 16h4" /></>}
      {name === "files" && <><path d="M5 3h9l5 5v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" /><path d="M14 3v5h5M8 13h8M8 17h8" /></>}
      {name === "books" && <><path d="M12 6a8 8 0 0 0-9-1v14a8 8 0 0 1 9 1 8 8 0 0 1 9-1V5a8 8 0 0 0-9 1ZM12 6v14" /></>}
      {name === "videos" && <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m10 9 5 3-5 3V9Z" /></>}
      {name === "statements" && <><path d="M5 3h14v18H5zM8 7h8M8 11h8M8 15h5M15 17l2 2 3-4" /></>}
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const isCurrent = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a
          className={styles.brand}
          href="/"
          aria-label="الهيئة العالمية للسنة النبوية - الرئيسية"
        >
          <span className={styles.logoFrame}>
            <Image
              className={styles.logo}
              src="/images/logo.png"
              alt="شعار الهيئة العالمية للسنة النبوية"
              width={76}
              height={76}
              priority
            />
          </span>
          <span className={styles.brandText}>
            <strong>الهيئة العالمية</strong>
            <small>للسنة النبوية</small>
          </span>
        </a>

        <nav className={styles.nav} aria-label="القائمة الرئيسية">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
            >
              <NavIcon name={item.icon} />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <details className={styles.mobileMenu}>
          <summary aria-label="فتح القائمة الرئيسية">
            <span className={styles.menuLabel}>القائمة</span>
            <span className={styles.menuIcon} aria-hidden="true">
              <i />
              <i />
            </span>
          </summary>
          <nav aria-label="القائمة الرئيسية للجوال">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
              >
                <NavIcon name={item.icon} />
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
