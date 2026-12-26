import { BookStack } from "@/components/books/book-stack";
import { HeroButtons } from "@/components/explore/hero-buttons";
import { SearchInput } from "@/components/explore/search-input";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionWrapper } from "@/components/layout/section-wrapper";

export function ExploreHero() {
  return (
    <SectionWrapper className="flex flex-col gap-14 md:mt-4 md:gap-20 desktop:flex-row desktop:gap-10">
      <div className="flex flex-col gap-6 md:max-w-140 desktop:max-w-none desktop:flex-1">
        <SectionHeader
          size="lg"
          eyebrow="guestHeroEyebrow"
          title="heroTitle"
          description="heroDescription"
          namespace="ExplorePage"
        />
        <SearchInput />
        <HeroButtons />
      </div>
      <div className="relative flex items-center justify-center desktop:flex-1">
        <div
          aria-hidden="true"
          className="relative size-65 rounded-full bg-accent md:size-95"
        >
          <div className="absolute top-0 -right-8 size-24 rounded-full bg-blob-sand md:top-2 md:-right-16 md:size-37.5" />
        </div>
        <BookStack className="absolute" size="lg" />
      </div>
    </SectionWrapper>
  );
}
