import Link from "next/link";
import { videoItems } from "@/data/content";
import { VideoPlayerCard } from "@/components/VideoPlayerCard/VideoPlayerCard";
import styles from "./VideosSection.module.css";

const featuredVideos = [videoItems[0], videoItems[6], videoItems[8]];

export function VideosSection() {
  return (
    <section className={styles.section} id="videos" aria-labelledby="videos-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div><span className={styles.eyebrow}>04 / المكتبة المرئية</span><h2 id="videos-title">المرئيات</h2></div>
          <Link href="/videos" className={styles.all}>تصفح جميع المرئيات <span aria-hidden="true">←</span></Link>
        </div>
        <div className={styles.grid}>{featuredVideos.map((video) => <VideoPlayerCard key={video.id} video={video} />)}</div>
        <Link href="/videos" className={styles.mobileAll}>عرض جميع المرئيات <span aria-hidden="true">←</span></Link>
      </div>
    </section>
  );
}
