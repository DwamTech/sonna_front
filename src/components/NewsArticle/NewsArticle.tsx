import Link from "next/link";
import { newsItems } from "@/data/content";
import { NewsArticleHero } from "@/components/NewsArticleHero/NewsArticleHero";
import styles from "./NewsArticle.module.css";

type Article = (typeof newsItems)[number];

export function NewsArticle({ article }: { article: Article }) {
  const related = newsItems.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <main className={styles.main}>
      <NewsArticleHero article={article} />
      <div className={styles.shell}>
        <div className={styles.layout}>
          <article className={styles.body}>
            {article.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            
          </article>
          <aside className={styles.aside} aria-label="أخبار أخرى">
            <h2>أخبار أخرى</h2>
            {related.map((item) => <Link href={`/news/${item.slug}`} key={item.slug}><span>{item.date}</span><strong>{item.title}</strong></Link>)}
            <Link className={styles.archiveLink} href="/news">تصفح كل الأخبار <span aria-hidden="true">←</span></Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
