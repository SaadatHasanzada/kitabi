import { useTranslations } from "next-intl";

import { MutedText } from "@/components/ui/muted-text";

interface Benefit {
  readonly titleKey: string;
  readonly descriptionKey: string;
}

const benefits: readonly Benefit[] = [
  {
    titleKey: "searchOpenLibraryTitle",
    descriptionKey: "searchOpenLibraryDescription",
  },
  {
    titleKey: "fourSimpleStatusesTitle",
    descriptionKey: "fourSimpleStatusesDescription",
  },
  {
    titleKey: "syncedToAccountTitle",
    descriptionKey: "syncedToAccountDescription",
  },
];

export function RegisterBenefits() {
  const t = useTranslations("Auth");

  return (
    <div className="relative z-999">
      <h2 className="mb-8 text-[26px] leading-[1.06] font-bold tracking-[-0.04em] text-brand">
        {t("threeThingsRightAway")}
      </h2>
      <ul className="flex flex-col gap-8">
        {benefits.map((benefit, index) => (
          <li key={benefit.titleKey} className="flex gap-4">
            <span className="grid size-10.5 shrink-0 place-items-center rounded-full bg-background text-lg font-bold text-primary">
              {index + 1}
            </span>
            <div>
              <span className="text-lg font-bold text-foreground">
                {t(benefit.titleKey)}
              </span>
              <MutedText>{t(benefit.descriptionKey)}</MutedText>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
