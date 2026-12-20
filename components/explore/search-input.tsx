"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { Search, X } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

export function SearchInput() {
  // TODO: Implement search functionality and handle search query state

  const t = useTranslations("ExplorePage");
  const tGeneral = useTranslations("General");

  const [searchQuery, setSearchQuery] = useState("");

  return (
    <InputGroup className="h-auto max-w-140 border-[1.5px] py-1.5 pr-1.5 pl-4.5">
      <InputGroupAddon className="pr-1 pl-0">
        <Search className="size-4.75 text-muted-foreground" />
      </InputGroupAddon>
      <InputGroupInput
        className="h-full py-0 text-[16px] text-foreground placeholder:text-[16px] placeholder:font-normal [&::-webkit-search-cancel-button]:appearance-none"
        type="search"
        placeholder={t("searchPlaceholder")}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {searchQuery && (
        <InputGroupButton
          type="button"
          variant="ghost"
          className="mx-2 size-9 rounded-full p-0 desktop:mx-2.5"
          aria-label={tGeneral("clearSearch")}
          onClick={() => setSearchQuery("")}
        >
          <X className="size-4 text-muted-foreground" />
        </InputGroupButton>
      )}
      <InputGroupAddon className="py-0" align="inline-end">
        <InputGroupButton
          className={cn(buttonVariants({ size: "lg" }), "h-11 px-5 font-bold")}
          variant="secondary"
        >
          {tGeneral("search")}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
