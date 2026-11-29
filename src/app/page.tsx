import { BooksSection } from "@/components/BooksSection/BooksSection";
import { FilesSection } from "@/components/FilesSection/FilesSection";
import { FoundationHero } from "@/components/FoundationHero/FoundationHero";
import { MembersShowcase } from "@/components/MembersShowcase/MembersShowcase";
import { MediaSection } from "@/components/MediaSection/MediaSection";
import { NewsSection } from "@/components/NewsSection/NewsSection";
import { ResearchSection } from "@/components/ResearchSection/ResearchSection";
import { SiteFooter } from "@/components/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { StatsSection } from "@/components/StatsSection/StatsSection";
import { VideosSection } from "@/components/VideosSection/VideosSection";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <FoundationHero />
        <NewsSection />
        <FilesSection />
        <BooksSection />
        <VideosSection />
        <MembersShowcase />
        <StatsSection />
        <ResearchSection />
        <MediaSection />
      </main>
      <SiteFooter />
    </>
  );
}
