import { notFound } from "next/navigation";
import { AboutSection } from "@/components/AboutSection/AboutSection";
import { ArchivePage } from "@/components/ArchivePage/ArchivePage";
import { BooksArchive } from "@/components/BooksArchive/BooksArchive";
import { FilesArchive } from "@/components/FilesArchive/FilesArchive";
import { MembersSection } from "@/components/MembersSection/MembersSection";
import { NewsArchive } from "@/components/NewsArchive/NewsArchive";
import { SiteFooter } from "@/components/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { VideosArchive } from "@/components/VideosArchive/VideosArchive";
import { archivePages } from "@/data/content";

export function generateStaticParams() {
  return ["about", "members", ...Object.keys(archivePages)].map((section) => ({ section }));
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (section === "about") return <><SiteHeader /><main><AboutSection /></main><SiteFooter /></>;
  if (section === "members") return <><SiteHeader /><main><MembersSection /></main><SiteFooter /></>;
  if (section === "news") return <><SiteHeader /><NewsArchive /><SiteFooter /></>;
  if (section === "files") return <><SiteHeader /><FilesArchive /><SiteFooter /></>;
  if (section === "books") return <><SiteHeader /><BooksArchive /><SiteFooter /></>;
  if (section === "videos") return <><SiteHeader /><VideosArchive /><SiteFooter /></>;
  if (!(section in archivePages)) notFound();
  const page = archivePages[section as keyof typeof archivePages];
  return <><SiteHeader /><ArchivePage {...page} /><SiteFooter /></>;
}
