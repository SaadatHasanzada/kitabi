import type { ElementType } from "react";
import { useTranslations } from "next-intl";

import { UserAvatar } from "@/components/layout/user-avatar";
import { MutedText } from "@/components/ui/muted-text";
import type { UserProfile } from "@/lib/auth";
import { cn } from "@/lib/utils";

interface AccountSummaryProps extends UserProfile {
  className?: string;
  avatarClassName?: string;
  nameAs?: ElementType;
}

export function AccountSummary({
  displayName,
  email,
  avatarText,
  avatarPhoto,
  className,
  avatarClassName,
  nameAs: Name = "p",
}: Readonly<AccountSummaryProps>) {
  const t = useTranslations("Nav");
  const name = displayName ?? t("reader");

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <UserAvatar
        text={avatarText}
        photo={avatarPhoto}
        className={cn("border-none", avatarClassName)}
      />
      <div className="flex min-w-0 flex-col">
        <Name className="truncate font-semibold" title={name}>
          {name}
        </Name>
        {email && (
          <MutedText size="sm" truncate title={email}>
            {email}
          </MutedText>
        )}
      </div>
    </div>
  );
}
