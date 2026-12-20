"use client";

import { useTranslations } from "next-intl";

import { Loader, LogOutIcon, SettingsIcon } from "lucide-react";

import { AccountSummary } from "@/components/layout/account-summary";
import { AccountTrigger } from "@/components/layout/account-trigger";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSignOut } from "@/hooks/use-sign-out";
import { Link } from "@/i18n/navigation";
import type { UserProfile } from "@/lib/auth";

export function AccountMenu(profile: Readonly<UserProfile>) {
  const t = useTranslations("Nav");
  const ta = useTranslations("Auth");
  const { isSigningOut, signOut } = useSignOut();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <AccountTrigger
            avatarText={profile.avatarText}
            avatarPhoto={profile.avatarPhoto}
          />
        }
      />
      <DropdownMenuContent
        sideOffset={14}
        className="flex w-62.5 flex-col p-4 pb-2 shadow-lg ring-brand/25"
      >
        <AccountSummary
          {...profile}
          className="mb-4"
          avatarClassName="size-9 text-base"
        />
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="cursor-pointer py-2"
          render={<Link href="/settings" />}
        >
          <SettingsIcon />
          {t("settings")}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="cursor-pointer py-2"
          variant="destructive"
          closeOnClick={false}
          disabled={isSigningOut}
          onClick={signOut}
        >
          {isSigningOut ? <Loader className="animate-spin" /> : <LogOutIcon />}
          {ta("signOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
