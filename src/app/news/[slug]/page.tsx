import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsArticle } from "@/components/NewsArticle/NewsArticle";
import { SiteFooter } from "@/components/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { newsItems } from "@/data/content";

export function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = newsItems.find((item) => item.slug === slug);
  return { title: article ? `${article.title} | أخبار الهيئة` : "أخبار الهيئة" };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = newsItems.find((item) => item.slug === slug);
  if (!article) notFound();

  return <><SiteHeader /><NewsArticle article={article} /><SiteFooter /></>;
}
