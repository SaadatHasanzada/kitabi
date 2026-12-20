import { SearchInput } from "@/components/explore/search-input";
import { SectionHeader } from "@/components/layout/section-header";
import { SectionWrapper } from "@/components/layout/section-wrapper";

export function ExploreHero() {
  return (
    <SectionWrapper className="flex flex-col gap-14 desktop:flex-row desktop:gap-4">
      <div className="flex max-w-140 flex-col gap-6 desktop:max-w-none desktop:flex-1">
        <SectionHeader
          size="lg"
          eyebrow="guestHeroEyebrow"
          title="heroTitle"
          description="heroDescription"
          namespace="ExplorePage"
        />
        <SearchInput />
      </div>
      <div className="relative flex items-center justify-center desktop:flex-1">
        <div
          aria-hidden="true"
          className="relative size-65 rounded-full bg-accent desktop:size-95"
        >
          <div className="absolute -top-2 -right-16 size-24 rounded-full bg-blob-sand desktop:size-37.5" />
        </div>
      </div>
    </SectionWrapper>
  );
}
