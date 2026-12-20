import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

import { MutedText } from "@/components/ui/muted-text";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  readonly title: string;
  readonly description: string;
  readonly eyebrow?: string;
  readonly size?: "default" | "lg";
  readonly values?: Record<string, string>;
  readonly namespace: string;
  readonly as?: "h1" | "h2" | "h3";
}

function emphasis(chunks: ReactNode) {
  return <span className="font-medium text-foreground">{chunks}</span>;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  size = "default",
  namespace,
  as: Heading = "h1",
  values,
}: SectionHeaderProps) {
  const t = useTranslations(namespace);
  const lg = size === "lg";

  return (
    <div>
      {eyebrow && (
        <span
          className={cn(
            "inline-block font-logo text-primary",
            lg ? "text-[24px] md:text-[32px]" : "text-[24px]",
          )}
        >
          {t(eyebrow)}
        </span>
      )}
      <Heading
        className={cn(
          "mt-1 mb-3 font-bold tracking-[-0.04em] text-brand",
          lg ? "text-[36px] md:text-[40px]" : "text-[32px]",
          "leading-[1.1] md:leading-[1.3]",
        )}
      >
        {t(title)}
      </Heading>
      <MutedText className={cn(lg && "text-[18px]")}>
        {t.rich(description, {
          ...values,
          b: emphasis,
        })}
      </MutedText>
    </div>
  );
}
