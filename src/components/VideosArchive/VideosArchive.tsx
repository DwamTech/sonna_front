import Link from "next/link";
import { videoItems } from "@/data/content";
import { VideoPlayerCard } from "@/components/VideoPlayerCard/VideoPlayerCard";
import styles from "./VideosArchive.module.css";

const collections = ["سلسلة التبيان", "مؤتمر خير أمة", "عمائم الإرهاب"];

export function VideosArchive() {
  return (
    <main className={styles.main}>
      <header className={`${styles.intro} subpageHero`}>
        <div className={styles.inner}>
          <Link href="/" className={styles.breadcrumb}>الرئيسية <span aria-hidden="true">/</span> المرئيات</Link>
          <span className={styles.kicker}>المكتبة المرئية</span>
          <h1>المرئيات</h1>
          <p>شاهد المواد المرئية المنشورة في أرشيف الهيئة العالمية للسنة النبوية.</p>
          <span className={styles.count}>{videoItems.length} مرئية</span>
        </div>
      </header>
      <div className={styles.content}>
        {collections.map((series) => {
          const videos = videoItems.filter((video) => video.series === series);
          return <section className={styles.collection} key={series} aria-labelledby={`series-${videos[0].id}`}>
            <div className={styles.collectionHeading}><h2 id={`series-${videos[0].id}`}>{series}</h2><span className={styles.collectionCount}>{videos.length} مرئيات</span></div>
            <div className={styles.grid}>{videos.map((video) => <VideoPlayerCard key={video.id} video={video} />)}</div>
          </section>;
        })}
      </div>
    </main>
  );
}
