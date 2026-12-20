import { useTranslations } from "next-intl";

import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function HeroButtons() {
  const t = useTranslations("ExplorePage");

  return (
    <div className="flex flex-col gap-4 md:flex-row">
      <Link
        className={cn(buttonVariants({ size: "lg" }), "font-bold")}
        href="#browse"
      >
        {t("startBrowsing")}
      </Link>
      <Link
        className={cn(
          buttonVariants({ size: "lg", variant: "outline" }),
          "font-bold",
        )}
        href="/my-books"
      >
        {t("myReadingList")}
      </Link>
    </div>
  );
}
