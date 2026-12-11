import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

import { SectionHeader } from "@/components/layout/section-header";
import { MutedText } from "@/components/ui/muted-text";
import { cn } from "@/lib/utils";

interface AuthStatusProps {
  readonly icon: ReactNode;
  readonly iconClassName?: string;
  readonly title: string;
  readonly description: string;
  readonly eyebrow?: string;
  readonly values?: Record<string, string>;
  readonly hint?: string;
  readonly children?: ReactNode;
}

export function AuthStatus({
  icon,
  iconClassName,
  hint,
  children,
  ...header
}: AuthStatusProps) {
  const t = useTranslations("Auth");

  return (
    <div className="flex flex-col gap-3">
      <div
        className={cn(
          "flex size-16 items-center justify-center rounded-full bg-secondary text-brand [&_svg]:size-7",
          iconClassName,
        )}
      >
        {icon}
      </div>
      <SectionHeader size="lg" namespace="Auth" {...header} />
      {hint && <MutedText size="sm">{t(hint)}</MutedText>}
      {children && (
        <div className="mt-6 flex flex-col gap-3 desktop:flex-row">
          {children}
        </div>
      )}
    </div>
  );
}
